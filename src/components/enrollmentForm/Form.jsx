"use client";
import * as React from "react";
import { useState } from "react";
import { createEnrollmentForm } from "@/utils/EnrollementForm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function StudentEnrollmentForm({formData, setFormData, handleInputChange, handleRadioChange, handleSubmit}) {
  const [livingArea, setLivingArea] = useState("");
  const [tier, setTier] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [profession, setProfession] = useState("");
  const [studentType, setStudentType] = useState("");
  const [grade, setGrade] = useState("");
  const [device, setDevice] = useState("");
  const [challenge, setChallenge] = useState("");
  const [aiFamiliarity, setAiFamiliarity] = useState("");
  const [confidenceLevel, setConfidenceLevel] = useState(""); 
  const [interestLevel, setInterestLevel] = useState(""); 
  const [aiChallenge, setAiChallenge] = useState("");
  const [aiMotivation, setAiMotivation] = useState("");
  const [aiInterestArea, setAiInterestArea] = useState("");
  const [usedAiTools, setUsedAiTools] = useState("");
  const [nousedAiTools, setNousedAiTools] = useState("");
  const [yesusedAiTools, setYesusedAiTools] = useState("");
  const [promptEngineering, setPromptEngineering] = useState("");
  const [ethicsInAI, setEthicsInAI] = useState("");
  const [onlinePlatform, setOnlinePlatform] = useState("");
  const [useTechnology, setUseTechnology] = useState("");
  const [onlinePlatformDoYouUse, setOnlinePlatformDoYouUse] = useState("");
  const [newSoftwareComfort, setNewSoftwareComfort] = useState("");
  const [preferedLearningStyle, setPreferedLearningStyle] = useState("");
  const [preferedLearningAlone, setPreferedLearningAlone] = useState("");
  const [learningAIPerWeek, setLearningAIPerWeek] = useState("");
  const [mostEngagingContent, setMostEngagingContent] = useState("");
  const [dificultiesInLearningMaterials, setDificultiesInLearningMaterials] =useState("");
  const [challangeInLearningAI, setChallangeInLearningAI] = useState("");
  const [experienceInCoding, setExperienceInCoding] = useState("");
  const [rateYourCoding, setRateYourCoding] = useState("");
  const [pursueCareerInAI, setPursueCareerInAI] = useState("");
  const [importanceOfAIInFuture, setImportanceOfAIInFuture] = useState("");
  const [importanceOfAIInFuture2, setImportanceOfAIInFuture2] = useState("");
  const [considerStudyingAI, setConsiderStudyingAI] = useState("");
  const [careerTypeYouInterested, setCareerTypeYouInterestedI] = useState("");
  const [participateInAIEvents, setParticipateInAIEventsI] = useState("");
  const [aiSolveProblem, setAiSolveProblem] = useState("");
  const [exploreAIRole, setExploreAIRole] = useState("");
  const [stayUpdateOnAIDevelopment, setStayUpdateOnAIDevelopment] =
    useState("");
  const [misconceptionAboutAi, setMisconceptionAboutAi] = useState("");

  const showAgeGroup =
    livingArea === "Rural Area" || (livingArea === "Urban Area" && tier !== "");
//   const showStudentProfession = ageGroup !== "Student";

  const showStudentOptions = profession === "Student";

  const showChallenges = device !== "";
  const showAIFamiliarity = challenge !== "";

  const showConfidenceFields =
    aiFamiliarity === "Yes" || aiFamiliarity === "A little";
  const showInterestFields = aiFamiliarity === "No";

  const showAIChallenges = showConfidenceFields && confidenceLevel !== "";
  const showAIMotivation = showInterestFields && interestLevel !== "";
  const showAIInterestArea = aiChallenge !== "" || aiMotivation !== "";
  const showUsedAiTools = aiInterestArea !== "";
  const showNotUsedAiTools = usedAiTools === "No" || promptEngineering !== "";
  const showYesUsedAiTools = usedAiTools === "Yes";
  const showPromptEngineeringField = yesusedAiTools !== "";
  const showEthicsInAIField =
    nousedAiTools == "Yes" || nousedAiTools === "A little";
  const showOnlinePlatformFields = ethicsInAI !== "" || nousedAiTools === "No";
  const showUseTechnologyForLearningFields = onlinePlatform === "Yes";
  const showOnlinePlatformDoYouUseField = useTechnology !== "";
  const showNewSoftwareToolsComfortField = onlinePlatformDoYouUse !== "";
  const showPreferedLearningStyle =
    newSoftwareComfort !== "" || onlinePlatform === "No";
  const showPreferedLearningAlone = preferedLearningStyle !== "";
  const showLearningAIPerWeek = preferedLearningAlone !== "";
  const showMostEngagingContent = learningAIPerWeek !== "";
  const showDificultiesInLearningMaterials = mostEngagingContent !== "";
  const showChallangingAboutLearningAI =
    dificultiesInLearningMaterials === "Yes";
  const showExperienceInCoding =
    challangeInLearningAI !== "" || dificultiesInLearningMaterials === "No";
  const showRateYourCoding = experienceInCoding === "Yes";
  const showPursueCareerInAI =
    experienceInCoding === "No" || rateYourCoding !== "";
  const showImportanceOfAIInFuture = pursueCareerInAI === "Yes";
  const showConsiderStudyingAI =
    pursueCareerInAI === "No" || pursueCareerInAI === "Undecided";
  const showTypeOfCareerYouInterested = importanceOfAIInFuture !== "";
  const showParticipateInAi =
    careerTypeYouInterested !== "" || importanceOfAIInFuture2 !== "";
  const showImportanceOfAIInFuture2 = considerStudyingAI !== "";
  const showAISolveRealWorldProblem = participateInAIEvents !== "";
  const showExploreAIRole = aiSolveProblem !== "";
  const showStayUpdateOnAIDevelopment = exploreAIRole !== "";
  const showMisconceptionAboutAi = stayUpdateOnAIDevelopment !== "";

  return (
    <Card className="w-[96%] md:w-[500px] md:p-5 ">
      <CardHeader>
        <CardTitle className="text-xl md:text-3xl">
          Student Enrollment Form
        </CardTitle>
        <CardDescription className="md:text-lg">
          Please fill all the details
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input 
              id="name" 
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter Your Name" />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                type="email"
                id="email"
                name="email"
                placeholder="Enter Your Mail"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input
                id="phone_number"
                name="phone_number"
                placeholder="Enter Your Phone Number"
                value={formData.phone_number}
                onChange={handleInputChange}
                required
              />
            </div>
            <RadioGroup
             value={formData.gender}
              className="flex flex-col gap-4 border-b border-gray-300 pb-4"
              defaultValue=""
              onValueChange={(value) => handleRadioChange("gender", value)}
            >
              <Label htmlFor="gender">Gender</Label>
              <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="r1" />
                  <Label htmlFor="male" className="text-xs">
                    Male
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Female" id="r2" />
                  <Label htmlFor="female" className="text-xs">
                    Female
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Prefer not to say" id="r3" />
                  <Label htmlFor="not_to_say" className="text-xs">
                    Prefer not to say
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Other" id="r4" />
                  <Label htmlFor="other" className="text-xs">
                    Other
                  </Label>
                </div>
              </div>
            </RadioGroup>

            <RadioGroup
              className="flex flex-col gap-4 border-b border-gray-300 pb-4"
              defaultValue="English"
              value={formData.preffered_Language}
              onValueChange={(value) => handleRadioChange("preffered_Language", value)}
            >
              <Label htmlFor="language">Preferred Language</Label>
              <div className="flex space-x-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="English" id="l1" />
                  <Label htmlFor="english" className="text-xs">
                    English
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Hindi" id="l2" />
                  <Label htmlFor="hindi" className="text-xs">
                    Hindi
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Other" id="l3" />
                  <Label htmlFor="other" className="text-xs">
                    Other
                  </Label>
                </div>
              </div>
            </RadioGroup>

            <RadioGroup
              className="flex flex-col gap-4 border-b border-gray-300 pb-4"
              value={formData.Where_do_you_live}
              onValueChange={(value) => {
                handleRadioChange("Where_do_you_live", value);
                setLivingArea(value);
                setTier("");
                setAgeGroup("");
              }}
            >
              <Label htmlFor="live">Where do you live?</Label>
              <div className="flex space-x-6">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Urban Area" id="r1" />
                  <Label htmlFor="Urban Area" className="text-xs">
                    Urban Area
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Rural Area" id="r2" />
                  <Label htmlFor="rural_area" className="text-xs">
                    Rural Area
                  </Label>
                </div>
              </div>
            </RadioGroup>
            {livingArea === "Urban Area" && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                // value={tier}
                value={formData.Which_tier_does_your_city_fall_under}
                onValueChange={(value) => {
                    handleRadioChange("Which_tier_does_your_city_fall_under", value);
                  setTier(value);
                  setAgeGroup("");
                }}
                // onValueChange={setAgeGroup}
              >
                <Label htmlFor="tier">
                  Which tier does your city fall under?
                </Label>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Tier 1" id="t1" />
                    <Label htmlFor="tier1" className="text-xs">
                      Tier 1
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Tier 2" id="t2" />
                    <Label htmlFor="tier2" className="text-xs">
                      Tier 2
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Tier 3" id="t3" />
                    <Label htmlFor="tier3" className="text-xs">
                      Tier 3
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showAgeGroup && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                value={formData.What_is_your_age_group}
                onValueChange={(value) => {
                    handleRadioChange("What_is_your_age_group", value);
                    setAgeGroup(value);
                }}
              >
                <Label htmlFor="age_group">What is your age group?</Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Below 15 years" id="a1" />
                    <Label htmlFor="below15" className="text-xs">
                      Below 15 years
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="16-18 years" id="a2" />
                    <Label htmlFor="16to18" className="text-xs">
                      16-18 years
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="19-21 years" id="a3" />
                    <Label htmlFor="19to21" className="text-xs">
                      19-21 years
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Above 21 years" id="a4" />
                    <Label htmlFor="above21" className="text-xs">
                      Above 21 years
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {ageGroup && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                value={formData.current_profession}
                onValueChange={(value) => {
                    handleRadioChange("current_profession", value)
                  setProfession(value);
                  setStudentType("");
                }}
              >
                <Label htmlFor="profession">
                  What is your current profession?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Student" id="p1" />
                    <Label htmlFor="student" className="text-xs">
                      Student
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Teacher" id="p2" />
                    <Label htmlFor="teacher" className="text-xs">
                      Teacher
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Working Professional" id="p3" />
                    <Label htmlFor="Working_Professional" className="text-xs">
                      Working Professional
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="p4" />
                    <Label htmlFor="other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {profession === "Student" && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                value={formData.Which_Student_are_you}
                onValueChange={(value) => {
                         handleRadioChange("Which_Student_are_you", value);
                       setStudentType(value) ;
                 }}
              >
                <Label htmlFor="which_student">Which student are you?</Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="School Student" id="r1" />
                    <Label htmlFor="school_student" className="text-xs">
                      School Student
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="College Student" id="r2" />
                    <Label htmlFor="college_student" className="text-xs">
                      College Student
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {studentType === "School Student" && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                value={formData.Which_grade_are_you_currently_in}
                onValueChange={(value) => {
                    handleRadioChange("Which_grade_are_you_currently_in", value);
                  setGrade(value);
                  setDevice(""); 
                }}
              >
                <Label htmlFor="which_grade">
                  Which grade are you currently in?
                </Label>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="9-10" id="g1" />
                    <Label htmlFor="grade9-10" className="text-xs">
                      9-10
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="11-12" id="g2" />
                    <Label htmlFor="grade11-12" className="text-xs">
                      11-12
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {studentType === "College Student" && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Which_grade_are_you_currently_in}
                onValueChange={(value) => {
                    handleRadioChange("Which_grade_are_you_currently_in", value);
                  setGrade(value);
                  setDevice(""); 
                }}
              >
                <Label htmlFor="field_of_study">
                  What is your major or field of study?
                </Label>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="B.Tech/BCA" id="f1" />
                    <Label htmlFor="B.Tech/BCA" className="text-xs">
                      B.Tech/BCA
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="B.com/BBA" id="f2" />
                    <Label htmlFor="B.com/BBA" className="text-xs">
                      B.com/BBA
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="f3" />
                    <Label htmlFor="other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {(grade || studentType === "College Student") && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                value={formData.What_device_do_you_primarily_use_for_studying}
                onValueChange={(value) => {
                    handleRadioChange("What_device_do_you_primarily_use_for_studying", value);
                  setDevice(value); 
                }}
              >
                <Label htmlFor="device">
                  What device do you primarily use for studying?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Smartphone" id="d1" />
                    <Label htmlFor="Smartphone" className="text-xs">
                      Smartphone
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Tablet" id="d2" />
                    <Label htmlFor="Tablet" className="text-xs">
                      Tablet
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Laptop/PC" id="d3" />
                    <Label htmlFor="Laptop/PC" className="text-xs">
                      Laptop/PC
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="d4" />
                    <Label htmlFor="other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}

            {showChallenges && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_challenges_do_you_face_in_your_studies}
                onValueChange={(value) => {
                    handleRadioChange("What_challenges_do_you_face_in_your_studies", value);
                    setChallenge(value); 
                }}
              >
                <Label htmlFor="challenges">
                  What challenges do you face in your study?
                </Label>
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Smartphone" id="r1" />
                    <Label htmlFor="Smartphone" className="text-xs">
                      Lack of resources
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="Understanding difficult concepts"
                      id="r2"
                    />
                    <Label
                      htmlFor="Understanding difficult concepts"
                      className="text-xs"
                    >
                      Understanding difficult concepts
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Manageing Time" id="r2" />
                    <Label htmlFor="Manageing Time" className="text-xs">
                      Manageing Time
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Staying motivated" id="r2" />
                    <Label htmlFor="Staying motivated" className="text-xs">
                      Staying motivated
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="r2" />
                    <Label htmlFor="other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}{" "}


            {showAIFamiliarity && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Are_you_familiar_with_AI_concepts}
                onValueChange={(value) => {
                    handleRadioChange("Are_you_familiar_with_AI_concepts", value);
                    setAiFamiliarity(value); 
                }}
              >
                <Label htmlFor="AI_familiar">
                  Are you familiar with AI concept?
                </Label>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="A little" id="r2" />
                    <Label htmlFor="A littlet" className="text-xs">
                      A little
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}

            {showConfidenceFields && (
              <RadioGroup
                value={formData.How_confident_are_you_in_understanding_Of_AI}
                onValueChange={(value) => {
                    handleRadioChange("How_confident_are_you_in_understanding_Of_AI", value);
                    setConfidenceLevel(value); 
                }}
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
              >
                <Label htmlFor="understanding_of_AI">
                  How confident are you in your understanding of AI?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value=" Very Confident" id="r1" />
                    <Label htmlFor=" Very Confident" className="text-xs">
                      Very Confident
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat confident" id="r2" />
                    <Label htmlFor="Somewhat confident" className="text-xs">
                      Somewhat confident
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not confident" id="r2" />
                    <Label htmlFor="Not confident" className="text-xs">
                      Not confident
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showAIChallenges && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_do_you_find_most_challenging_about_learning_AI}
                onValueChange={(value) => {
                    handleRadioChange("What_do_you_find_most_challenging_about_learning_AI", value);
                    setAiChallenge(value); 
                }}
              >
                <Label htmlFor="understanding_of_AI">
                  What do you find most challenging about learning AI?
                </Label>
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Understanding concept" id="c1" />
                    <Label htmlFor="Understanding concept" className="text-xs">
                      Understanding concept
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Practical application" id="c2" />
                    <Label htmlFor="Practical application" className="text-xs">
                      Practical application
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Finding time" id="c3" />
                    <Label htmlFor="Finding time" className="text-xs">
                      Finding time
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Lack of resources" id="c4" />
                    <Label htmlFor="Lack of resources" className="text-xs">
                      Lack of resources
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showInterestFields && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_interested_are_you_in_learning_about_AI}
                onValueChange={(value) => {
                    handleRadioChange("How_interested_are_you_in_learning_about_AI", value);
                    setInterestLevel(value); 
                }}
              >
                <Label htmlFor="understanding_of_AI">
                  How interested are you in learning about AI?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value=" Very Interested" id="r1" />
                    <Label htmlFor=" Very Interestedt" className="text-xs">
                      Very Interested
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat interested" id="r2" />
                    <Label htmlFor="Somewhat interested" className="text-xs">
                      Somewhat interested
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not interested" id="r2" />
                    <Label htmlFor="Not interested" className="text-xs">
                      Not interested
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showAIMotivation && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_is_your_primary_motivation_for_learning_AI}
                onValueChange={(value) => {
                    handleRadioChange("What_is_your_primary_motivation_for_learning_AI", value);
                    setAiMotivation(value); 
                }}
              >
                <Label htmlFor="learning_AI">
                  What is your primary motivation for learning AI?
                </Label>
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Career opportunities" id="m1" />
                    <Label htmlFor="Career opportunities" className="text-xs">
                      Career opportunities
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Personal interest" id="m2" />
                    <Label htmlFor="Personal interest" className="text-xs">
                      Personal interest
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Academic requirement" id="m3" />
                    <Label htmlFor="Academic requirement" className="text-xs">
                      Academic requirement
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="m4" />
                    <Label htmlFor="Other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showAIInterestArea && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Which_area_of_AI_interests_you_the_most}
                onValueChange={(value) => {
                    handleRadioChange("Which_area_of_AI_interests_you_the_most", value);
                    setAiInterestArea(value); 
                }}
              >
                <Label htmlFor="area_of_interests_AI">
                  Which area of AI interests you the most?
                </Label>
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Machine Learning" id="ai1" />
                    <Label htmlFor="Machine Learning" className="text-xs">
                      Machine Learning
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="Natural language processing"
                      id="ai2"
                    />
                    <Label
                      htmlFor="Natural language processing"
                      className="text-xs"
                    >
                      Natural language processing
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Robotics" id="ai3" />
                    <Label htmlFor="Robotics" className="text-xs">
                      Robotics
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="AI tools" id="ai4" />
                    <Label htmlFor="AI tools" className="text-xs">
                      AI tools
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showUsedAiTools && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Have_you_used_any_AI_tools_before}
                onValueChange={(value) => {
                    handleRadioChange("Have_you_used_any_AI_tools_before", value);
                    setUsedAiTools(value); 
                }}
              >
                <Label htmlFor="used_of_AI_tools">
                  Have you used any AI tools before?
                </Label>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Yes" id="u1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="u2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showYesUsedAiTools && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Which_AI_tools_have_you_used}
                onValueChange={(value) => {
                    handleRadioChange("Which_AI_tools_have_you_used", value);
                    setYesusedAiTools(value); 
                }}
              >
                <Label htmlFor="which_AI_tools_use">
                  Which AI tools have you used?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value=" ChatGPT" id="r1" />
                    <Label htmlFor=" ChatGPTt" className="text-xs">
                      ChatGPT
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Midjourney" id="r2" />
                    <Label htmlFor="Midjourney" className="text-xs">
                      Midjourney
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Gemini" id="r2" />
                    <Label htmlFor="Gemini" className="text-xs">
                      Gemini
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="r2" />
                    <Label htmlFor="Other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showPromptEngineeringField && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_have_any_prior_knowledge_of_prompt_engineering}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_have_any_prior_knowledge_of_prompt_engineering", value);
                    setPromptEngineering(value); 
                }}
              >
                <Label htmlFor="knowledge_of_propmt">
                  Do you have any prior knowledge of prompt engineering?
                </Label>
                <div className="flex space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value=" Yes" id="r1" />
                    <Label htmlFor=" Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showNotUsedAiTools && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Did_you_know_about_Ethical_Consideration_of_AI}
                onValueChange={(value) => {
                    handleRadioChange("Did_you_know_about_Ethical_Consideration_of_AI", value);
                    setNousedAiTools(value); 
                }}
              >
                <Label htmlFor="Ethical_Consideration_of_AI">
                  Did you know about Ethical Consideration of AI
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor=" Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="A little" id="r2" />
                    <Label htmlFor="A little" className="text-xs">
                      A little
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showEthicsInAIField && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_important_do_you_think_ethics_are_in_AI}
                onValueChange={(value) => {
                    handleRadioChange("How_important_do_you_think_ethics_are_in_AI", value);
                    setEthicsInAI(value); 
                }}
              >
                <Label htmlFor="ethics_in_AI">
                  How important do you think ethics are in AI?
                </Label>
                <div className="flex flex-col space-y-3">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value=" Very important" id="r1" />
                    <Label htmlFor=" Very importantt" className="text-xs">
                      Very important
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat important" id="r2" />
                    <Label htmlFor="Somewhat important" className="text-xs">
                      Somewhat important
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not important" id="r2" />
                    <Label htmlFor="Not important" className="text-xs">
                      Not important
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showOnlinePlatformFields && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_use_any_online_platforms_for_learning}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_use_any_online_platforms_for_learning", value);
                    setOnlinePlatform(value); 
                }}
              >
                <Label htmlFor="online_platforms_for_learning">
                  Do you use any online platforms for learning?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showUseTechnologyForLearningFields && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_often_do_you_use_technology_for_learning}
                onValueChange={(value) => {
                    handleRadioChange("How_often_do_you_use_technology_for_learning", value);
                    setUseTechnology(value); 
                }}
              >
                <Label htmlFor="use_technology_for_learning">
                  How often do you use technology for learning?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Daily" id="r1" />
                    <Label htmlFor="Daily" className="text-xs">
                      Daily
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Weekly" id="r2" />
                    <Label htmlFor="Weekly" className="text-xs">
                      Weekly
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Occasionally" id="r2" />
                    <Label htmlFor="Occasionally" className="text-xs">
                      Occasionally
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Rarely" id="r2" />
                    <Label htmlFor="Rarely" className="text-xs">
                      Rarely
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showOnlinePlatformDoYouUseField && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Which_online_learning_platforms_do_you_use}
                onValueChange={(value) => {
                    handleRadioChange("Which_online_learning_platforms_do_you_use", value);
                    setOnlinePlatformDoYouUse(value); 
                }}
              >
                <Label htmlFor="online_learning_platform_doYouUse">
                  Which online learning platforms do you use?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Coursera" id="r1" />
                    <Label htmlFor="Coursera" className="text-xs">
                      Coursera
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Udemy" id="r2" />
                    <Label htmlFor="Udemy" className="text-xs">
                      Udemy
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Youtube" id="r2" />
                    <Label htmlFor="Youtube" className="text-xs">
                      Youtube
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="r2" />
                    <Label htmlFor="Other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showNewSoftwareToolsComfortField && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_comfortable_are_you_with_using_new_software_tools}
                onValueChange={(value) => {
                    handleRadioChange("How_comfortable_are_you_with_using_new_software_tools", value);
                    setNewSoftwareComfort(value); 
                }}
              >
                <Label htmlFor="comfortable_new_software_tool">
                  How comfortable are you with using new software tools?
                </Label>
                <div className="flex flex-col space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Very comfortable" id="r1" />
                    <Label htmlFor="Very comfortable" className="text-xs">
                      Very comfortable
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat comfortable" id="r2" />
                    <Label htmlFor="Somewhat comfortable" className="text-xs">
                      Somewhat comfortable
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not confortable" id="r2" />
                    <Label htmlFor="Not confortable" className="text-xs">
                      Not confortable
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showPreferedLearningStyle && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_is_your_preferred_learning_style}
                onValueChange={(value) => {
                    handleRadioChange("What_is_your_preferred_learning_style", value);
                    setPreferedLearningStyle(value); 
                }}
              >
                <Label htmlFor="comfortable_new_software_tool">
                  What is your preferred learning style?
                </Label>
                <div className="flex flex-col space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Visual(Videos, Images)" id="r1" />
                    <Label htmlFor="Visual(Videos, Images)" className="text-xs">
                      Visual(Videos, Images)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Auditory(Listening)" id="r2" />
                    <Label htmlFor="Auditory(Listening)" className="text-xs">
                      Auditory(Listening)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Reading/Writing" id="r2" />
                    <Label htmlFor="Reading/Writing" className="text-xs">
                      Reading/Writing
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Hands-on(Practicals)" id="r2" />
                    <Label htmlFor="Hands-on(Practicals)" className="text-xs">
                      Hands-on(Practicals)
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showPreferedLearningAlone && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_prefer_learning_alone_or_in_a_group}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_prefer_learning_alone_or_in_a_group", value);
                    setPreferedLearningAlone(value); 
                }}
              >
                <Label htmlFor="prefer_learning_alone_group">
                  Do you prefer learning alone or in a group?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Alone" id="r1" />
                    <Label htmlFor="Alone" className="text-xs">
                      Alone
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Group" id="r2" />
                    <Label htmlFor="Group" className="text-xs">
                      Group
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showLearningAIPerWeek && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_much_time_can_you_dedicate_to_learning_AI_per_week}
                onValueChange={(value) => {
                    handleRadioChange("How_much_time_can_you_dedicate_to_learning_AI_per_week", value);
                    setLearningAIPerWeek(value); 
                }}
              >
                <Label htmlFor="prefer_learning_alone_group">
                  How much time can you dedicate to learning AI per week?
                </Label>
                <div className="flex flex-col space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Less then 2 hours" id="r1" />
                    <Label htmlFor="Less then 2 hours" className="text-xs">
                      Less then 2 hours
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="2-4 hours" id="r2" />
                    <Label htmlFor="2-4 hours" className="text-xs">
                      2-4 hours
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="4-6 hours" id="r2" />
                    <Label htmlFor="4-6 hours" className="text-xs">
                      4-6 hours
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="More than 6 hours" id="r2" />
                    <Label htmlFor="More than 6 hours" className="text-xs">
                      More than 6 hours
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showMostEngagingContent && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_type_of_content_do_you_find_most_engaging}
                onValueChange={(value) => {
                    handleRadioChange("What_type_of_content_do_you_find_most_engaging", value);
                    setMostEngagingContent(value); 
                }}
              >
                <Label htmlFor="most_engaging_content">
                  What type of content do you find most engaging?
                </Label>
                <div className="flex flex-col space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Interactive Tutorials" id="r1" />
                    <Label htmlFor="Interactive Tutorials" className="text-xs">
                      Interactive Tutorials
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Videos" id="r2" />
                    <Label htmlFor="Videos" className="text-xs">
                      Videos
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Articles" id="r2" />
                    <Label htmlFor="Articles" className="text-xs">
                      Articles
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Quizzes" id="r2" />
                    <Label htmlFor="Quizzes" className="text-xs">
                      Quizzes
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showDificultiesInLearningMaterials && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_face_any_difficulties_in_accessing_learning_materials}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_face_any_difficulties_in_accessing_learning_materials", value);
                    setDificultiesInLearningMaterials(value); 
                }}
              >
                <Label htmlFor="dificulties_learning_materials">
                  Do you face any difficulties in accessing learning materials?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showChallangingAboutLearningAI && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                onValueChange={setChallangeInLearningAI}
                
              >
                <Label htmlFor="challange_learning_AI">
                  What do you find most challenging about learning AI?
                </Label>
                <div className="flex flex-col space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Internt access" id="r1" />
                    <Label htmlFor="Internt access" className="text-xs">
                      Internt access
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Availability of Resources" id="r2" />
                    <Label
                      htmlFor="Availability of Resources"
                      className="text-xs"
                    >
                      Availability of Resources
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Language Barriers" id="r2" />
                    <Label htmlFor="Language Barriers" className="text-xs">
                      Language Barriers
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Technical issues" id="r2" />
                    <Label htmlFor="Technical issues" className="text-xs">
                      Technical issues
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showExperienceInCoding && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_have_any_prior_experience_with_coding}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_have_any_prior_experience_with_coding", value);
                    setExperienceInCoding(value); 
                }}
              >
                <Label htmlFor="esperience_coding">
                  Do you have any prior experience with coding?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showRateYourCoding && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_would_you_rate_your_coding_skills}
                onValueChange={(value) => {
                    handleRadioChange("How_would_you_rate_your_coding_skills", value);
                    setRateYourCoding(value); 
                }}
              >
                <Label htmlFor="rate_coding">
                  How would you rate your coding skills?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Beginner" id="r1" />
                    <Label htmlFor="Beginner" className="text-xs">
                      Beginner
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Intermediate" id="r2" />
                    <Label htmlFor="Intermediate" className="text-xs">
                      Intermediate
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Advanced" id="r2" />
                    <Label htmlFor="Advanced" className="text-xs">
                      Advanced
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showPursueCareerInAI && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_plan_to_pursue_a_career_in_AI}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_plan_to_pursue_a_career_in_AI", value);
                    setPursueCareerInAI(value); 
                }}
              >
                <Label htmlFor="pursue_career">
                  Do you plan to persue a career in AI?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Undecided" id="r2" />
                    <Label htmlFor="Undecided" className="text-xs">
                      Undecided
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showImportanceOfAIInFuture && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_important_is_AI_in_your_future_career_plans}
                onValueChange={(value) => {
                    handleRadioChange("How_important_is_AI_in_your_future_career_plans", value);
                    setImportanceOfAIInFuture(value); 
                }}
              >
                <Label htmlFor="future_career_plans">
                  How important is AI in your future career plans?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Very important" id="r1" />
                    <Label htmlFor="Very important" className="text-xs">
                      Very important
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat important" id="r2" />
                    <Label htmlFor="Somewhat important" className="text-xs">
                      Somewhat important
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not important" id="r2" />
                    <Label htmlFor="Not important" className="text-xs">
                      Not important
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showConsiderStudyingAI && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Would_you_consider_studying_AI_at_a_higher_education_level}
                onValueChange={(value) => {
                    handleRadioChange("Would_you_consider_studying_AI_at_a_higher_education_level", value);
                    setConsiderStudyingAI(value); 
                }}
              >
                <Label htmlFor="consider_studying_AI">
                  Would you consider studying AI at a higher education level?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="May be" id="r2" />
                    <Label htmlFor="May be" className="text-xs">
                      May be
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showTypeOfCareerYouInterested && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_type_of_AI_career_are_you_interested_in}
                onValueChange={(value) => {
                    handleRadioChange("What_type_of_AI_career_are_you_interested_in", value);
                    setCareerTypeYouInterestedI(value); 
                }}
              >
                <Label htmlFor="career_you_interested">
                  What type of AI career are you interested in?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Data Scientist" id="r1" />
                    <Label htmlFor="Data Scientist" className="text-xs">
                      Data Scientist
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="AI Researcher" id="r2" />
                    <Label htmlFor="AI Researcher" className="text-xs">
                      AI Researcher
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="AI Engineer" id="r2" />
                    <Label htmlFor="AI Engineer" className="text-xs">
                      AI Engineer
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Other" id="r2" />
                    <Label htmlFor="Other" className="text-xs">
                      Other
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showImportanceOfAIInFuture2 && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_important_is_AI_in_your_future_career_plans}
                onValueChange={(value) => {
                    handleRadioChange("How_important_is_AI_in_your_future_career_plans", value);
                    setImportanceOfAIInFuture2(value); 
                }}
              >
                <Label htmlFor="future_career_plans">
                  How important is AI in your future career plans?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Very important" id="r1" />
                    <Label htmlFor="Very important" className="text-xs">
                      Very important
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Somewhat important" id="r2" />
                    <Label htmlFor="Somewhat important" className="text-xs">
                      Somewhat important
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Not important" id="r2" />
                    <Label htmlFor="Not important" className="text-xs">
                      Not important
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showParticipateInAi && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_often_do_you_participate_in_AI_related_events}
                onValueChange={(value) => {
                    handleRadioChange("How_often_do_you_participate_in_AI_related_events", value);
                    setParticipateInAIEventsI(value); 
                }}
              >
                <Label htmlFor="participate_AI_evnets">
                  How often do you participate in AI-related events?
                </Label>
                <div className="flex md:flex-row flex-col space-y-2 md:space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Frequentlyt" id="r1" />
                    <Label htmlFor="Frequentlyt" className="text-xs">
                      Frequentlyt
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Occasionally" id="r2" />
                    <Label htmlFor="Occasionally" className="text-xs">
                      Occasionally
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Rarely" id="r2" />
                    <Label htmlFor="Rarely" className="text-xs">
                      Rarely
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Never" id="r2" />
                    <Label htmlFor="Never" className="text-xs">
                      Never
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showAISolveRealWorldProblem && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Do_you_think_AI_can_help_solve_realworld_problems}
                onValueChange={(value) => {
                    handleRadioChange("Do_you_think_AI_can_help_solve_realworld_problems", value);
                    setAiSolveProblem(value); 
                }}
              >
                <Label htmlFor="AI_solve_problem">
                  Do you think AI can help solve real-world problems?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="May be" id="r2" />
                    <Label htmlFor="May be" className="text-xs">
                      May be
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showExploreAIRole && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.Would_you_like_to_explore_AIs_role_in_creative_arts}
                onValueChange={(value) => {
                    handleRadioChange("Would_you_like_to_explore_AIs_role_in_creative_arts", value);
                    setExploreAIRole(value); 
                }}
              >
                <Label htmlFor="explore_AI_role">
                  Would you like to explore AI&apos;s role in creative arts?
                </Label>
                <div className="flex  space-x-6">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Yes" id="r1" />
                    <Label htmlFor="Yes" className="text-xs">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="r2" />
                    <Label htmlFor="No" className="text-xs">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showStayUpdateOnAIDevelopment && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.How_do_you_stay_updated_on_new_AI_developments}
                onValueChange={(value) => {
                    handleRadioChange("How_do_you_stay_updated_on_new_AI_developments", value);
                    setStayUpdateOnAIDevelopment(value); 
                }}
              >
                <Label htmlFor="update_AI_development">
                  How do you stay updated on new AI developments?
                </Label>
                <div className="flex  flex-col space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="Social Media" id="r1" />
                    <Label htmlFor="Social Media" className="text-xs">
                      Social Media
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="News Websites" id="r2" />
                    <Label htmlFor="News Websites" className="text-xs">
                      News Websites
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Online Courses" id="r2" />
                    <Label htmlFor="Online Courses" className="text-xs">
                      Online Courses
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="AI can solve all problems" id="r2" />
                    <Label
                      htmlFor="I don’t follow AI developments"
                      className="text-xs"
                    >
                      I don&apos;t follow AI developments
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
            {showMisconceptionAboutAi && (
              <RadioGroup
                className="flex flex-col gap-4 border-b border-gray-300 pb-4"
                defaultValue=""
                value={formData.What_do_you_think_is_the_biggest_misconception_about_AI}
                onValueChange={(value) => {
                    handleRadioChange("What_do_you_think_is_the_biggest_misconception_about_AI", value);
                    setMisconceptionAboutAi(value); 
                }}
              >
                <Label htmlFor="misconception_of_AI">
                  What do you think is the biggest misconception about AI?
                </Label>
                <div className="flex flex-col  space-y-2">
                  <div className="flex  items-center space-x-2">
                    <RadioGroupItem value="AI will replace all jobs" id="r1" />
                    <Label
                      htmlFor="AI will replace all jobs"
                      className="text-xs"
                    >
                      AI will replace all jobs
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="AI is too complex to understand"
                      id="r2"
                    />
                    <Label
                      htmlFor="AI is too complex to understand"
                      className="text-xs"
                    >
                      AI is too complex to understand
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem
                      value="AI is only for tech experts"
                      id="r2"
                    />
                    <Label
                      htmlFor="AI is only for tech experts"
                      className="text-xs"
                    >
                      AI is only for tech experts
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="AI can solve all problems" id="r2" />
                    <Label
                      htmlFor="AI can solve all problems"
                      className="text-xs"
                    >
                      AI can solve all problems
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            )}
          </div>
          <Button type="submit" className="mt-6">Submit</Button>
        </form>
      </CardContent>
      {/* <CardFooter className="flex px-5 py-5 justify-between">
        <Button type='submit'>Submit</Button>
        <button type="submit" onSubmit={handleSubmit} className=" bg-gray-900 text-white px-3.5 py-1.5 rounded-lg hover:bg-gray-700">Submit</button>
      </CardFooter> */}
    </Card>
  );
}
export default StudentEnrollmentForm;
