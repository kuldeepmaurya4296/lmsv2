"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { updateUserProgress } from "@/utils/UserProgress";
import { motion, AnimatePresence } from "framer-motion";
import PDFViewer from "@/components/PDFViewer";

// Utility function for local storage progress management
const LocalProgressManager = {
  // Generate a unique key for local storage
  getProgressKey: (userId, chapterId) => `progress_${userId}_${chapterId}`,

  // Save progress to local storage
  saveProgress: (userId, chapterId, progressData) => {
    try {
      const key = LocalProgressManager.getProgressKey(userId, chapterId);
      localStorage.setItem(
        key,
        JSON.stringify({
          ...progressData,
          timestamp: Date.now(),
        })
      );
    } catch (error) {
      console.error('Error saving local progress:', error);
    }
  },

  // Retrieve progress from local storage
  getProgress: (userId, chapterId) => {
    try {
      const key = LocalProgressManager.getProgressKey(userId, chapterId);
      const storedProgress = localStorage.getItem(key);
      return storedProgress ? JSON.parse(storedProgress) : null;
    } catch (error) {
      console.error('Error retrieving local progress:', error);
      return null;
    }
  },

  // Clear progress for a specific chapter
  clearProgress: (userId, chapterId) => {
    try {
      const key = LocalProgressManager.getProgressKey(userId, chapterId);
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error clearing local progress:', error);
    }
  },
};

function ChapterPlayer({ selectedChapter, courseId, userId, fetchedProgress }) {
  const playerRef = useRef(null);
  const progressIntervalRef = useRef(null);

  const [currentProgress, setCurrentProgress] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [initialStartTime, setInitialStartTime] = useState(null);

  // Continuous progress tracking
  const trackContinuousProgress = useCallback(
    async (currentTime) => {
      if (!selectedChapter?._id || !userId || videoDuration <= 0) return;

      try {
        // Save to local storage immediately
        LocalProgressManager.saveProgress(userId, selectedChapter._id, {
          currentProgress: currentTime,
          chapterDuration: videoDuration,
          isCompleted: currentTime >= videoDuration * 0.9,
        });
      } catch (error) {
        console.error('Continuous progress tracking error:', error);
      }
    },
    [userId, selectedChapter?._id, videoDuration]
  );

  // Periodic server progress update
  const updateProgressToServer = useCallback(async () => {
    if (!selectedChapter?._id || !userId || videoDuration <= 0) return;

    try {
      const localStorageProgress = LocalProgressManager.getProgress(
        userId,
        selectedChapter._id
      );

      if (localStorageProgress) {
        try {
          await updateUserProgress({
            userId,
            chapterId: selectedChapter._id,
            currentProgress: localStorageProgress.currentProgress,
            chapterDuration: videoDuration,
            isCompleted:
              localStorageProgress.currentProgress >= videoDuration * 0.9,
          });

          console.log('Periodic server progress update successful', {
            currentProgress: localStorageProgress.currentProgress,
            chapterId: selectedChapter._id,
          });
        } catch (serverUpdateError) {
          // Log server update error but continue with progress tracking
          console.error('Periodic server progress update failed:', serverUpdateError);
        }

        // Always log progress, even if server update fails
        await updateUserProgress({
          userId,
          chapterId: selectedChapter._id,
          currentProgress: localStorageProgress.currentProgress,
          chapterDuration: videoDuration,
          isCompleted:
            localStorageProgress.currentProgress >= videoDuration * 0.9,
          forceLog: true, // Force progress logging
        });

        console.log('Forced progress logging', {
          currentProgress: localStorageProgress.currentProgress,
          chapterId: selectedChapter._id,
        });
      }
    } catch (error) {
      console.error('Periodic progress update error:', error);
    }
  }, [userId, selectedChapter?._id, videoDuration]);

  // Handle video play
  const handleVideoPlay = () => {
    // Clear any existing interval
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    // Start interval to update progress to server every 30 seconds
    progressIntervalRef.current = setInterval(() => {
      updateProgressToServer();
    }, 30000);
  };

  // Handle video pause
  const handleVideoPause = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    // Optionally, update progress to server immediately
    updateProgressToServer();
  };

  // Handle time update and progress tracking
  const handleTimeUpdate = (event) => {
    const currentTime = event.target.currentTime;

    // Update current progress
    if (currentTime > currentProgress) {
      setCurrentProgress(currentTime);
      trackContinuousProgress(currentTime);
    }
  };

  // Handle video loaded metadata
  const handleLoadedMetadata = (event) => {
    const duration = event.target.duration;
    setVideoDuration(duration);

    // Update local storage with chapter duration
    if (selectedChapter?._id && userId) {
      const localProgress =
        LocalProgressManager.getProgress(userId, selectedChapter._id) || {};
      LocalProgressManager.saveProgress(userId, selectedChapter._id, {
        ...localProgress,
        chapterDuration: duration,
      });
    }

    // Set initial start time
    const startTime = determineInitialStartTime();

    console.log('Initial Start Time:', {
      startTime,
      chapterId: selectedChapter?._id,
    });

    setInitialStartTime(startTime);

    // Also set currentProgress to the same value
    setCurrentProgress(startTime);
  };

  // Handle video ended
  const handleVideoEnded = useCallback(async () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    if (selectedChapter?._id && userId) {
      try {
        // Mark as fully completed
        await updateUserProgress({
          userId,
          chapterId: selectedChapter._id,
          currentProgress: videoDuration,
          chapterDuration: videoDuration,
          isCompleted: true,
        });

        // Clear local storage progress
        LocalProgressManager.clearProgress(userId, selectedChapter._id);
      } catch (error) {
        console.error('Video end progress update error:', error);
      }
    }
  }, [userId, selectedChapter?._id, videoDuration]);

  // Determine initial start time with local storage and server progress support
  const determineInitialStartTime = useCallback(() => {
    // Check local storage first - highest priority
    const localProgress = LocalProgressManager.getProgress(
      userId,
      selectedChapter?._id
    );

    if (localProgress) {
      const savedProgress = localProgress.currentProgress;
      const savedDuration = localProgress.chapterDuration;

      console.log('Local Storage Progress:', {
        savedProgress,
        savedDuration,
        chapterId: selectedChapter?._id,
      });

      // If saved progress is valid and not near the end
      if (
        savedProgress &&
        savedDuration &&
        savedProgress > 0 &&
        savedProgress < savedDuration * 0.95
      ) {
        // Start 5 seconds before last progress to provide context
        return Math.max(0, savedProgress - 5);
      }
    }

    // Fallback to server-side progress
    if (
      fetchedProgress.success &&
      fetchedProgress?.data?.currentProgress &&
      fetchedProgress?.data?.chapterDuration
    ) {
      const serverProgress = fetchedProgress.data.currentProgress;
      const serverDuration = fetchedProgress.data.chapterDuration;

      console.log('Server Progress:', {
        serverProgress,
        serverDuration,
        chapterId: selectedChapter?._id,
      });

      // If server progress is valid and not near the end
      if (serverProgress > 0 && serverProgress < serverDuration * 0.95) {
        // Start 5 seconds before last progress to provide context
        return Math.max(0, serverProgress - 5);
      }
    }

    // If no valid progress found, start from beginning
    console.log('No valid progress found, starting from beginning');
    return 0;
  }, [userId, selectedChapter?._id, fetchedProgress]);

  // Reset and initialize on chapter change
  useEffect(() => {
    // Determine initial start time
    const startTime = determineInitialStartTime();
    setInitialStartTime(startTime);
    setCurrentProgress(startTime); // Set currentProgress to startTime

    // Initialize local storage progress for the new chapter
    if (selectedChapter?._id && userId) {
      // If there's no local storage progress, initialize with currentProgress
      const existingProgress = LocalProgressManager.getProgress(
        userId,
        selectedChapter._id
      );

      if (!existingProgress) {
        LocalProgressManager.saveProgress(userId, selectedChapter._id, {
          currentProgress: startTime,
          chapterDuration: 0, // Will be updated onLoadedMetadata
          isCompleted: false,
        });
      }
    }

    // Cleanup any existing progress interval
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [selectedChapter?._id]);

  // Set player currentTime when initialStartTime is determined
  useEffect(() => {
    if (
      initialStartTime !== null &&
      playerRef.current &&
      playerRef.current.currentTime !== undefined
    ) {
      playerRef.current.currentTime = initialStartTime;
    }
  }, [initialStartTime]);

  const playerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <AnimatePresence>
      {selectedChapter?.type === "Chapter" ? (
        <motion.div
          className="w-full h-full max-w-[860px] max-h-full rounded-[10px] overflow-hidden"
          style={{ boxShadow: "0 2px 2px rgba(104, 104, 104, 0.25)" }}
          variants={playerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          key={selectedChapter._id}
        >
          <MuxPlayer
            ref={playerRef}
            startTime={Math.round(initialStartTime)}
            playbackId={selectedChapter?.muxData?.playbackId}
            width={860}
            height={500}
            onPlay={handleVideoPlay}
            onPause={handleVideoPause}
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={handleTimeUpdate}
            onEnded={handleVideoEnded}
            className="w-full h-full"
          />
        </motion.div>
      ) : (
        <PDFViewer
          pdfUrl={selectedChapter?.url}
          className="w-full h-full max-w-[860px] max-h-full rounded-[10px]"
        />
      )}
    </AnimatePresence>
  );
}

export default ChapterPlayer;
