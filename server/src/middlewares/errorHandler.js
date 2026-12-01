export const errorHandler = (err, req, res, next) => {

    const status = err.status || 500

    if (status == 500) {
        console.error(err)
    }

    const body = {
        message: status === 5000 ? 'Internal server error' : err.message,
    }

    if (err.errors) {
        body.errors = err.errors
    }

    res.status(status).json(body)
}