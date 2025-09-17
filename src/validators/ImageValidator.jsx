export default function ImageValidator(e) {
    let { files } = e.target
    if (files.length === 0)
        return "Pic Field IS Mandetorey"

    else if (files.length === 1) {
        let file = files[0]
        if (file.size > 1048576)
            return "File Is to High. Plese Uplod a File upto 1MB "
        else if (file.type === "image/jpg" || file.type === "image/png" || file.type === "image/jpeg")
            return ""
        else
            return "Invalid pic. Please Uplod .jpg.png.jpeg formate"
    }
    else {
        var errorMessage = []
        Array.from(e.target.files).forEach((file,index) => {
            if (file.size > 1048576)
                errorMessage.push(`Pic ${index+1} Is to High. Plese Uplod a File upto 1MB`) 
            else if (file.type === "image/jpg" || file.type === "image/png" || file.type === "image/jpeg" || file.type === "image/webp");
                
            else
                errorMessage.push(`Invalid pic ${index+1}. Please Upload .jpg, .png, .jpeg, .webp formate`)
        })
        console.log(errorMessage);
        
        return errorMessage===0?"":errorMessage.toString()
    }
}



// export default function ImageValidator(e) {
//   let { files } = e.target
//   console.log(files)

//   if (files.lenght === 0) {
//     return "pic feild is mendatory"
//   }
//   else if (files.lenght == 1) {
//     return ""
//   }
//   else {

//   }
// }
