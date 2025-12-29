import Profile from "../models/Profile.js";
import User from "../models/User.js";

export const createProfile = async (req, res) => {
  try {
    const {
      userId,
      companyName,
      logo,
      banner,
      description,
      address,
      website,
      socialLinks = {},
      teamSize,
    } = req.body;

    if (!userId) {
      return res
        .status(400)
        .json({ success: false, message: "User ID is required" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (await Profile.findOne({ user: userId })) {
      return res.status(400).json({
        success: false,
        message: "Profile already exists for this user",
      });
    }

    const requiredFields = [
      "companyName",
      "logo",
      "banner",
      "description",
      "website",
    ];
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res
          .status(400)
          .json({ success: false, message: `${field} is required` });
      }
    }

    if (
      !address ||
      !["street", "city", "state", "country", "postalCode"].every(
        (field) => address[field]
      )
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Complete address is required" });
    }

    const profile = new Profile({
      user: userId,
      companyName,
      logo,
      banner,
      description,
      address,
      website,
      socialLinks: {
        linkedin: socialLinks.linkedin || "",
        twitter: socialLinks.twitter || "",
        facebook: socialLinks.facebook || "",
        instagram: socialLinks.instagram || "",
      },
      teamSize: teamSize || null,
    });

    const savedProfile = await profile.save();

    user.profile = savedProfile._id;
    user.profileCompleted = true;
    await user.save();

    return res.status(201).json({
      success: true,
      message: "Profile created successfully",
      data: { profile: savedProfile, user },
    });
  } catch (error) {
    console.error("Create profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Error creating profile",
      error: error.message,
    });
  }
};

// export const createProfile = async (req, res) => {
//   try {
//     const {
//       companyName,
//       logo,
//       banner,
//       description,
//       address,
//       website,
//       socialLinks = {},
//       teamSize,
//     } = req.body;

//     // Required main fields
//     const requiredFields = [
//       "companyName",
//       "logo",
//       "banner",
//       "description",
//       "website",
//     ];
//     const addressFields = ["street", "city", "state", "country", "postalCode"];

//     // Validate required main fields
//     for (const field of requiredFields) {
//       if (!req.body[field]) {
//         return res.status(400).json({
//           success: false,
//           message: `${
//             field.charAt(0).toUpperCase() + field.slice(1)
//           } is required`,
//         });
//       }
//     }

//     // Validate address fields
//     if (!address) {
//       return res.status(400).json({
//         success: false,
//         message: "Address is required",
//       });
//     }
//     for (const field of addressFields) {
//       if (!address[field]) {
//         return res.status(400).json({
//           success: false,
//           message: `Address ${field} is required`,
//         });
//       }
//     }

//     // // Check for duplicate profile by company name
//     // const existingProfile = await Profile.findOne({ companyName });
//     // if (existingProfile) {
//     //   return res.status(400).json({
//     //     success: false,
//     //     message: "A profile with this company name already exists",
//     //   });
//     // }

//     // Create the new profile
//     const profile = new Profile({
//       user: req.user.userId,
//       companyName,
//       logo,
//       banner,
//       description,
//       address,
//       website,
//       socialLinks: {
//         linkedin: socialLinks.linkedin || "",
//         twitter: socialLinks.twitter || "",
//         facebook: socialLinks.facebook || "",
//         instagram: socialLinks.instagram || "",
//       },
//       teamSize: teamSize || null,
//     });

//     // Save the profile to the database
//     const savedProfile = await profile.save();

//     // Update user's profileCompleted status
//     const updatedUser = await User.findByIdAndUpdate(
//       req.user.userId,
//       { profileCompleted: true },
//       { new: true }
//     );

//     // Respond with the newly created profile
//     return res.status(201).json({
//       success: true,
//       message: "Profile created successfully",
//       data: {
//         profile: savedProfile,
//         user: updatedUser,
//       },
//     });
//   } catch (error) {
//     console.error("Create profile error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error creating profile",
//       error: error.message || "An unknown error occurred",
//     });
//   }
// };

export const getSupplierProfile = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    const profile = await Profile.findOne({ user: userId }).populate({
      path: "products",
      select: "-__v", // Excludes the version key, add or remove fields as needed
    });
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Get supplier profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Error retrieving profile",
      error: error.message || "Unknown error occurred",
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    // if (!profile) {
    //   return res.status(404).json({
    //     success: false,
    //     message: "Profile not found",
    //   });
    // }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Error retrieving profile",
      error: error.message || "Unknown error occurred",
    });
  }
};

// Update profile
export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating profile",
      error: error.message || "Unknown error occurred",
    });
  }
};

// Delete profile
export const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findByIdAndDelete(req.params.id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully",
    });
  } catch (error) {
    console.error("Delete profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Error deleting profile",
      error: error.message || "Unknown error occurred",
    });
  }
};

// Get all profiles
export const getAllProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find({});
    return res.status(200).json({
      success: true,
      data: profiles,
    });
  } catch (error) {
    console.error("Get all profiles error:", error);
    return res.status(500).json({
      success: false,
      message: "Error retrieving profiles",
      error: error.message || "Unknown error occurred",
    });
  }
};
