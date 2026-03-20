import Swal from "sweetalert2";

export const alertSuccess = async(message) => {
    return Swal.fire({
        icon: 'success',
        title: "success",
        text: message,
    })
}

export const alertError = async(message) => {
    return Swal.fire({
        icon: 'error',
        title: "Ups",
        text: message,
    })
}

export const alertConfirm = async(message) => {
    return Swal.fire({
        icon: 'warning',
        title: "Are you sure?",
        text: message,
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    })
}