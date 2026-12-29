/* GET homepage */
const index = (req, res) => {
  res.render('index', { title: 'Realestate Bussiness Management System' });
};
module.exports = {
    index,
};