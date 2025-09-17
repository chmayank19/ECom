
//  createRecord===================>>>>>>>>>>>>>
export async function createRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}${collection}`, {
        method: "post",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({ ...payload })
    })
    return await response.json()
}
//    ------------If payload Has Files
export async function createMultiPartRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}${collection}`, {
        method: "post",
        headers: {
        },
        body: payload
    })
    return await response.json()
}
// ====================================================




// Get Record===========================>>>>>>>>>>>>>>>
export async function getRecord(collection) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}${collection}`, {
        method: "GET",
        headers: {
            "content-type": "application/json"
        }
    })
    return await response.json()
}
// =====================================================



// Update Record=========================>>>>>>>>>>>>>>>
export async function updateRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}${collection}/${payload.id}`, {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify({ ...payload })

    })
    return await response.json()
}
//  If payload Has files----------
export async function updateMultiPartRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}${collection}/${payload.get('id')}`, {
        method: "PUT",
        headers: {
        },
        body: payload
    })
    return await response.json()
}
// =================================================




// delete record=====================>>>>>>>>>>>>>>>
export async function deleteRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}${collection}/${payload.id}`, {
        method: "DELETE",
        headers: {
            "content-type": "application/json"
        }
    })
    return await response.json()
}