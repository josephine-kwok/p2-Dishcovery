const errorHandler = (error, req, res, next) => {
    let message = "Internal Server Error"
    let status = 500

    if (error.name === "BadReq") {
        message = "Please fill the blank"
        status = 400
    }

    if (error.name === "InputMissing") {
        message = "Please select at least one ingredient"
        status = 400
    }


    if (error.name === "SequelizeUniqueConstraintError" || error.name === "SequelizeValidationError") {
        message = error.errors[0].message
        status = 400
    }

    if (error.name === "ValidationError") {
        message = error.message
        status = 400
    }

    if (error.name === "Unauthorized" || error.name === "JsonWebTokenError") {
        message = "Please login first"
        status = 401
    }

    if (error.name === "LoginError") {
        message = "Invalid email and/or password"
        status = 401
    }
    
    if (error.name === "Forbidden") {
        message = "You are not allowed to perform this action"
        status = 403
    }

    if (error.name === "NotFound") {
        message = "Data not found"
        status = 404
    }

    res.status(status).json({
        message
    })
}

module.exports = errorHandler