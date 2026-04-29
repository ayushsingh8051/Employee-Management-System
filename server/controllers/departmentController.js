import Department from "../models/Department.js"


const getDepartments = async (req, res) => {
    try {

        const departments = await Department.find()

        return res.status(200).json({
            success: true,
            departments
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            error: 'get department server error'
        })
    }
}

const addDepartment = async (req, res) => {
    try {

        const { dep_name, description } = req.body

        const newDepartment = new Department({
            dep_name,
            description
        })

        await newDepartment.save()

        return res.status(201).json({
            success: true,
            department: newDepartment
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            error: 'add department server error'
        })
    }
}

export const getDepartmentCount = async (req, res) => {
  try {
    const count = await Department.countDocuments();

    res.json({
      success: true,
      count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Correct usage of findById
    const department = await Department.findById(id);

    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
      });
    }

    return res.status(200).json({
      success: true,
      department,
    });
  } catch (error) {
    console.error(error); // helpful for debugging
    return res.status(500).json({
      success: false,
      error: 'Edit department server error',
    });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { dep_name, description } = req.body;

    const updateDep = await Department.findByIdAndUpdate(
      { _id: id },
      { dep_name, description },
      { new: true }
    );

    if (!updateDep) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
      });
    }

    return res.status(200).json({
      success: true,
      updateDep,
    });
  } catch (error) {
    console.error(error); // helpful for debugging
    return res.status(500).json({
      success: false,
      error: 'Update department server error',
    });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedep = await Department.findByIdAndDelete(id);

    if (!deletedep) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
      });
    }

    return res.status(200).json({
      success: true,
      deletedep,
      message: 'Department deleted successfully',
    });
  } catch (error) {
    console.error(error); // helpful for debugging
    return res.status(500).json({
      success: false,
      error: 'Delete department server error',
    });
  }
}

export { addDepartment, getDepartments, getDepartment, updateDepartment, deleteDepartment }