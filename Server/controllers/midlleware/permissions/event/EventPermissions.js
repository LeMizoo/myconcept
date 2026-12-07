import checkOwner from './checkowner.js'

const EventPermissions = {
    update:{
        roles:['admin'],
        owner: checkOwner,
    },
    delete:{
        roles:['admin'],
        owner:checkOwner,
    }
}

export default EventPermissions;