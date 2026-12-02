"use client"
import React from 'react'
import { useState } from "react";
import { createEnrollmentForm } from "@/utils/EnrollementForm";
import StudentEnrollmentForm from "@/components/enrollmentForm/Form"
import { useToast } from "@/components/ui/use-toast"
function StudentEnrollment() {

  const { toast } = useToast(); 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    gender: "",
    preffered_Language: "",
    Where_do_you_live: "",
    Which_tier_does_your_city_fall_under: "",
    What_is_your_age_group: "",
    current_profession: "",
    Which_Student_are_you: "",
    Which_grade_are_you_currently_in: "",
    What_device_do_you_primarily_use_for_studying: "",
    What_challenges_do_you_face_in_your_studies: "",
    Are_you_familiar_with_AI_concepts: "",
    How_confident_are_you_in_understanding_Of_AI: "",
    What_do_you_find_most_challenging_about_learning_AI: "",
    How_interested_are_you_in_learning_about_AI: "",
    What_is_your_primary_motivation_for_learning_AI:"",
    Which_area_of_AI_interests_you_the_most: "",
    Have_you_used_any_AI_tools_before: "",
    Which_AI_tools_have_you_used: "",
    Do_you_have_any_prior_knowledge_of_prompt_engineering: "",
    Did_you_know_about_Ethical_Consideration_of_AI: "",
    How_important_do_you_think_ethics_are_in_AI: "",
    Do_you_use_any_online_platforms_for_learning: "",
    How_often_do_you_use_technology_for_learning: "",
    Which_online_learning_platforms_do_you_use: "",
    How_comfortable_are_you_with_using_new_software_tools: "",
    What_is_your_preferred_learning_style: "",
    Do_you_prefer_learning_alone_or_in_a_group: "",
    How_much_time_can_you_dedicate_to_learning_AI_per_week: "",
    What_type_of_content_do_you_find_most_engaging: "",
    Do_you_face_any_difficulties_in_accessing_learning_materials: "",
    Do_you_have_any_prior_experience_with_coding: "",
    How_would_you_rate_your_coding_skills: "",
    Do_you_plan_to_pursue_a_career_in_AI: "",
    How_important_is_AI_in_your_future_career_plans: "",
    What_type_of_AI_career_are_you_interested_in: "",
    Would_you_consider_studying_AI_at_a_higher_education_level: "",
    How_often_do_you_participate_in_AI_related_events: "",
    Do_you_think_AI_can_help_solve_realworld_problems: "",
    Would_you_like_to_explore_AIs_role_in_creative_arts: "",
    How_do_you_stay_updated_on_new_AI_developments: "",
    What_do_you_think_is_the_biggest_misconception_about_AI: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleRadioChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // // console.log("form data : ",formData)
    try {
      const result = await createEnrollmentForm(formData);
      if (result.success) {
        toast({
          title: "Success",
          description: "Form submitted successfully!",
          status: "success",
        });
        
      } else {
        toast({
          title: "Error",
          description: result.message || "An error occurred while submitting the form.",
          status: "error",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        status: "error",
      });
    }
  };
  return (
    <>
    <StudentEnrollmentForm 
    formData={formData} 
    setFormData={setFormData}
    handleInputChange={handleInputChange}
    handleRadioChange={handleRadioChange}
    handleSubmit={handleSubmit}/>
    </>
  )
}

export default StudentEnrollment;
