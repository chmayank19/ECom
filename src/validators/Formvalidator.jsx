export default function FormValidator(e) {
    let { name, value } = e.target
    switch (name) {
        case "name":
        case "name":
            if (value & value.length === 0)
                return name + "Field is Mendatory"
            else if (value.length < 3 || value.length > 50)
                return name + "Length Must be 3-50 Character"
            else
                return ""

        case "size":
            if (value & value.length === 0)
                return name + "Field is Mendatory"
            else if (value.length > 10)
                return name + "Length Must be 10 Character"
            else
                return ""


        case "stockQuantity":
            if (value & value.length === 0)
                return "Stock Quantity Price Field is Mendatory"
            else if (value < 0)
                return "Stock Quantity Must be a positive value or 0"
            else
                return ""


        case "basePrice":
            if (value & value.length === 0)
                return "Base Price Field is Mendatory"
            else if (value < 1)
                return "Base Price Must be a positive value"
            else
                return ""


        case "discount":
            if (value & value.length === 0)
                return name + "Field is Mendatory"
            else if (value < 0 || value > 99)
                return name + "Discount Must be 0-99%"
            else
                return ""


        case "message":
            if (value & value.length === 0)
                return name + "Field is Mendatory"
            else if (value.length < 50)
                return name + "Length Must 50 Character or more"
            else
                return ""



        default:
            return ""
    }
}
