import mongoose from "mongoose";

const EnrollementFormSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true 
    },
    phone_number: { 
        type: String, 
        required: true 
    },
    gender: { 
        type: String, 
        required: true 
    },
    preffered_Language: { 
        type: String, 
        required: true, 
        enum: ['English', 'Hindi', 'Other'],
        default: 'English'  // Default value set
    },
    Where_do_you_live: { 
        type: String, 
        required: true,   // Corrected 'Rular_area' to 'Rural_area'
    },
    Which_tier_does_your_city_fall_under: { 
        type: String,
        default: ''  // Default value set
    },
    What_is_your_age_group: { 
        type: String, 
        required: true,
        default: ''  // Default value set
    },
    current_profession: { 
        type: String, 
        required: true, 
        enum: ['Student', 'Teacher', 'Working Professional', 'Other'],
        default: 'Student'  // Default value set
    },
    Which_Student_are_you: { 
        type: String, 
    },
    Which_grade_are_you_currently_in: { 
        type: String, 
    },
    What_is_your_major_or_field_of_study: { 
        type: String,   // Default value set
    },
    What_device_do_you_primarily_use_for_studying: { 
        type: String,   // Default value set
    },
    What_challenges_do_you_face_in_your_studies: { 
        type: String, // Default value set
    },
    Are_you_familiar_with_AI_concepts: { 
        type: String,  // Default value set
    },
    How_confident_are_you_in_understanding_Of_AI: { 
        type: String,
    },
    What_do_you_find_most_challenging_about_learning_AI: { 
        type: String,
    },
    How_interested_are_you_in_learning_about_AI: { 
        type: String,
    },
    What_is_your_primary_motivation_for_learning_AI: { 
        type: String,
    },
    Which_area_of_AI_interests_you_the_most: { 
        type: String,
    },
    Have_you_used_any_AI_tools_before: { 
        type: String,
    },
    Which_AI_tools_have_you_used: { 
        type: String,
    },
    Do_you_have_any_prior_knowledge_of_prompt_engineering: { 
        type: String, 
    },
    Did_you_know_about_Ethical_Consideration_of_AI: { 
        type: String,
    },
    How_important_do_you_think_ethics_are_in_AI: { 
        type: String,// Default value set
    },
    Do_you_use_any_online_platforms_for_learning: { 
        type: String,
    },
    How_often_do_you_use_technology_for_learning: { 
        type: String,
    },
    Which_online_learning_platforms_do_you_use: { 
        type: String,
    },
    How_comfortable_are_you_with_using_new_software_tools: { 
        type: String,
    },
    What_is_your_preferred_learning_style: { 
        type: String,
    },
    Do_you_prefer_learning_alone_or_in_a_group: { 
        type: String,
    },
    How_much_time_can_you_dedicate_to_learning_AI_per_week: { 
        type: String,
    },
    What_type_of_content_do_you_find_most_engaging: { 
        type: String,
    },
    Do_you_face_any_difficulties_in_accessing_learning_materials: { 
        type: String,
    },
    Do_you_have_any_prior_experience_with_coding: { 
        type: String,
    },
    How_would_you_rate_your_coding_skills: { 
        type: String,
    },
    Do_you_plan_to_pursue_a_career_in_AI: { 
        type: String,
    },
    How_important_is_AI_in_your_future_career_plans: { 
        type: String,
    },
    What_type_of_AI_career_are_you_interested_in: { 
        type: String,
    },
    Would_you_consider_studying_AI_at_a_higher_education_level: { 
        type: String,
    },
    How_often_do_you_participate_in_AI_related_events: { 
        type: String,
    },
    Do_you_think_AI_can_help_solve_realworld_problems: { 
        type: String,
    },
    Would_you_like_to_explore_AIs_role_in_creative_arts: { 
        type: String,
    },
    How_do_you_stay_updated_on_new_AI_developments: { 
        type: String,
    },
    What_do_you_think_is_the_biggest_misconception_about_AI: { 
        type: String,
    }
},
{
  timestamps: true, // Automatically manage createdAt and updatedAt
});

EnrollementFormSchema.index({ userId: 1 });
EnrollementFormSchema.index({ email: 1 });
EnrollementFormSchema.index({ phone_number: 1 });
EnrollementFormSchema.index({ preffered_Language: 1 });
EnrollementFormSchema.index({ gender: 1 });

export default mongoose.models.Enrollementform || mongoose.model("Enrollementform", EnrollementFormSchema);
