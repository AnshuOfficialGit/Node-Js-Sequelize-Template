const helpers = require("../helpers");
module.exports.userListData = (req, list) => ({
  id: list.id,
  name: list.name,
  email: list.email,
  mobile: list?.userDetails?.mobile,
  profile_image: list?.userDetails?.profile_image,
  status: helpers.capitalizeFirstLetter(list.status),
  created_at: helpers.formatDateTime(list.created_at),
});
