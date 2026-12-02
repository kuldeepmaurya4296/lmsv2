"use server";

import dbConnect from "@/lib/dbConnect";
import mongoose from "mongoose";
import User from "@/models/User";
import { auth, clerkClient } from "@clerk/nextjs/server";
import Enrollementform from "@/models/Enrollementform";
import { revalidatePath } from "next/cache";

export async function createEnrollmentForm({
    name,
    email,
    phone_number,
    gender,
    preffered_Language,
    Where_do_you_live,
    Which_tier_does_your_city_fall_under,
    What_is_your_age_group,
    current_profession,
    Which_Student_are_you,
    Which_grade_are_you_currently_in,
    What_device_do_you_primarily_use_for_studying,
    What_challenges_do_you_face_in_your_studies,
    Are_you_familiar_with_AI_concepts,
    How_confident_are_you_in_understanding_Of_AI,
    What_do_you_find_most_challenging_about_learning_AI,
    How_interested_are_you_in_learning_about_AI,
    What_is_your_primary_motivation_for_learning_AI,
    Which_area_of_AI_interests_you_the_most,
    Have_you_used_any_AI_tools_before,
    Which_AI_tools_have_you_used,
    Do_you_have_any_prior_knowledge_of_prompt_engineering,
    Did_you_know_about_Ethical_Consideration_of_AI,
    How_important_do_you_think_ethics_are_in_AI,
    Do_you_use_any_online_platforms_for_learning,
    How_often_do_you_use_technology_for_learning,
    Which_online_learning_platforms_do_you_use,
    How_comfortable_are_you_with_using_new_software_tools,
    What_is_your_preferred_learning_style,
    Do_you_prefer_learning_alone_or_in_a_group,
    How_much_time_can_you_dedicate_to_learning_AI_per_week,
    What_type_of_content_do_you_find_most_engaging,
    Do_you_face_any_difficulties_in_accessing_learning_materials,
    Do_you_have_any_prior_experience_with_coding,
    How_would_you_rate_your_coding_skills,
    Do_you_plan_to_pursue_a_career_in_AI,
    How_important_is_AI_in_your_future_career_plans,
    What_type_of_AI_career_are_you_interested_in,
    Would_you_consider_studying_AI_at_a_higher_education_level,
    How_often_do_you_participate_in_AI_related_events,
    Do_you_think_AI_can_help_solve_realworld_problems,
    Would_you_like_to_explore_AIs_role_in_creative_arts,
    How_do_you_stay_updated_on_new_AI_developments,
    What_do_you_think_is_the_biggest_misconception_about_AI
}) {
  try {
    await dbConnect();
    const { userId } = await auth();
    const user = await User.findOne({ userId });
    // console.log(user)
    // console.log(user._id,name,phone_number,gender,preffered_Language,Where_do_you_live,What_is_your_age_group,current_profession)

    if (!user._id || !name || !email || !phone_number || !gender || !preffered_Language || !Where_do_you_live || !What_is_your_age_group || !current_profession) {
      throw new Error("All required fields must be provided and valid.");
    }

    const newEnrollmentForm = new Enrollementform({
      userId:user._id,
      name,
      email,
      phone_number,
      gender,
      preffered_Language,
      Where_do_you_live,
      Which_tier_does_your_city_fall_under: Which_tier_does_your_city_fall_under || "null",
      What_is_your_age_group,
      current_profession,
      Which_Student_are_you: Which_Student_are_you || "null",
      Which_grade_are_you_currently_in: Which_grade_are_you_currently_in || "null",
      What_device_do_you_primarily_use_for_studying: What_device_do_you_primarily_use_for_studying || "null",
      What_challenges_do_you_face_in_your_studies: What_challenges_do_you_face_in_your_studies || "null",
      Are_you_familiar_with_AI_concepts: Are_you_familiar_with_AI_concepts || "null",
      How_confident_are_you_in_understanding_Of_AI: How_confident_are_you_in_understanding_Of_AI || "null",
      What_do_you_find_most_challenging_about_learning_AI: What_do_you_find_most_challenging_about_learning_AI || "null",
      How_interested_are_you_in_learning_about_AI: How_interested_are_you_in_learning_about_AI || "null",
      What_is_your_primary_motivation_for_learning_AI: What_is_your_primary_motivation_for_learning_AI || "null",
      Which_area_of_AI_interests_you_the_most: Which_area_of_AI_interests_you_the_most || "null",
      Have_you_used_any_AI_tools_before: Have_you_used_any_AI_tools_before || "null",
      Which_AI_tools_have_you_used: Which_AI_tools_have_you_used || "null",
      Do_you_have_any_prior_knowledge_of_prompt_engineering: Do_you_have_any_prior_knowledge_of_prompt_engineering || "null",
      Did_you_know_about_Ethical_Consideration_of_AI: Did_you_know_about_Ethical_Consideration_of_AI || "null",
      How_important_do_you_think_ethics_are_in_AI: How_important_do_you_think_ethics_are_in_AI || "null",
      Do_you_use_any_online_platforms_for_learning: Do_you_use_any_online_platforms_for_learning || "null",
      How_often_do_you_use_technology_for_learning: How_often_do_you_use_technology_for_learning || "null",
      Which_online_learning_platforms_do_you_use: Which_online_learning_platforms_do_you_use || "null",
      How_comfortable_are_you_with_using_new_software_tools: How_comfortable_are_you_with_using_new_software_tools || "null",
      What_is_your_preferred_learning_style: What_is_your_preferred_learning_style || "null",
      Do_you_prefer_learning_alone_or_in_a_group: Do_you_prefer_learning_alone_or_in_a_group || "null",
      How_much_time_can_you_dedicate_to_learning_AI_per_week: How_much_time_can_you_dedicate_to_learning_AI_per_week || "null",
      What_type_of_content_do_you_find_most_engaging: What_type_of_content_do_you_find_most_engaging || "null",
      Do_you_face_any_difficulties_in_accessing_learning_materials: Do_you_face_any_difficulties_in_accessing_learning_materials || "null",
      Do_you_have_any_prior_experience_with_coding: Do_you_have_any_prior_experience_with_coding || "null",
      How_would_you_rate_your_coding_skills: How_would_you_rate_your_coding_skills || "null",
      Do_you_plan_to_pursue_a_career_in_AI: Do_you_plan_to_pursue_a_career_in_AI || "null",
      How_important_is_AI_in_your_future_career_plans: How_important_is_AI_in_your_future_career_plans || "null",
      What_type_of_AI_career_are_you_interested_in: What_type_of_AI_career_are_you_interested_in || "null",
      Would_you_consider_studying_AI_at_a_higher_education_level: Would_you_consider_studying_AI_at_a_higher_education_level || "null",
      How_often_do_you_participate_in_AI_related_events: How_often_do_you_participate_in_AI_related_events || "null",
      Do_you_think_AI_can_help_solve_realworld_problems: Do_you_think_AI_can_help_solve_realworld_problems || "null",
      Would_you_like_to_explore_AIs_role_in_creative_arts: Would_you_like_to_explore_AIs_role_in_creative_arts || "null",
      How_do_you_stay_updated_on_new_AI_developments: How_do_you_stay_updated_on_new_AI_developments || "null",
      What_do_you_think_is_the_biggest_misconception_about_AI: What_do_you_think_is_the_biggest_misconception_about_AI || "null"
    });

    await newEnrollmentForm.save();

    // Update the User schema to set isEnrolledForm to true
    await User.findOneAndUpdate(
      { userId: userId },
      { isEnrolledForm: true },
      { new: true }
    );

    // console.log('Enrollment form created successfully!');
    revalidatePath('/');

    return { success: true, data: JSON.parse(JSON.stringify(newEnrollmentForm)) };
  } catch (error) {
    console.error('Error creating enrollment form:', error);
    return { success: false, message: error.message };
  }
}

export async function GetEnrollmentFormByUserid(userId) {
    try {
      await dbConnect();
  
      // Validate input parameters
      if (!mongoose.isValidObjectId(userId)) {
        throw new Error("Invalid  User ID.");
      }
  
      const enrollementform = await Enrollementform.findOne({
        userId:userId
      });
  
      if (!enrollementform) {
        throw new Error("Enrollment form not found for this user.");
      }
  
  
      // console.log("Enrollment form retrive succesfull");
  
      return { success: true, data: JSON.parse(JSON.stringify(enrollementform)) };
    } catch (err) {
      console.error("Error Find enrollment by userId:", err);
      throw { success: false, message: err.message };
    }
}

export async function GetAllEnrollmentForm(){
try {
    await dbConnect();
    const enrollment= await Enrollementform.find({});
    return { success: true, data: JSON.parse(JSON.stringify(enrollment)) };
} catch (error) {
    console.error("Error Find enrollment :", error.message);
    throw { success: false, message: error.message };
}
}