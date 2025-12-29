import Professional from '../models/Professional.js';

// Get professionals by location
export const getProfessionalsByLocation = async (req, res) => {
  try {
    const { location } = req.params;
    const [latitude, longitude] = location.split(',').map(Number);

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: 'Invalid location coordinates'
      });
    }

    // Find professionals within 50km radius
    const professionals = await Professional.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [longitude, latitude]
          },
          $maxDistance: 50000 // 50km in meters
        }
      },
      isAvailable: true
    }).populate('userId', 'name email');

    res.status(200).json({
      success: true,
      data: professionals
    });
  } catch (error) {
    console.error('Error in getProfessionalsByLocation:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching professionals',
      error: error.message
    });
  }
};

// Create a new professional profile
export const createProfessional = async (req, res) => {
  try {
    const professionalData = {
      ...req.body,
      userId: req.user._id // Assuming you have authentication middleware
    };

    const professional = await Professional.create(professionalData);

    res.status(201).json({
      success: true,
      data: professional
    });
  } catch (error) {
    console.error('Error in createProfessional:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating professional profile',
      error: error.message
    });
  }
};

// Update professional profile
export const updateProfessional = async (req, res) => {
  try {
    const professional = await Professional.findOneAndUpdate(
      { userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!professional) {
      return res.status(404).json({
        success: false,
        message: 'Professional profile not found'
      });
    }

    res.status(200).json({
      success: true,
      data: professional
    });
  } catch (error) {
    console.error('Error in updateProfessional:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating professional profile',
      error: error.message
    });
  }
};

// Get professional profile
export const getProfessionalProfile = async (req, res) => {
  try {
    const professional = await Professional.findOne({ userId: req.user._id })
      .populate('userId', 'name email');

    if (!professional) {
      return res.status(404).json({
        success: false,
        message: 'Professional profile not found'
      });
    }

    res.status(200).json({
      success: true,
      data: professional
    });
  } catch (error) {
    console.error('Error in getProfessionalProfile:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching professional profile',
      error: error.message
    });
  }
}; 