const { userListData } = require("./response");

module.exports.userList = (req, lists) => {
  if (req.params.id) {
    return userListData(req, lists);
  } else {
    return lists.map((list) => userListData(req, list));
  }
};
