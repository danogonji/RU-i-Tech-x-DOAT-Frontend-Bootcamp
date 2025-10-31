import mockUsers from '../data/mockUsers';

let users = [...mockUsers];

const userService = {
  getUsers: async () => {
    return users;
  },

  addUser: async (newUser) => {
    const user = { id: Date.now(), ...newUser };
    users.push(user);
    return user;
  },

  deleteUser: async (id) => {
    users = users.filter(user => user.id !== id);
    return true;
  },

  getUserById: async (id) => {
    return users.find(user => user.id === id);
  }
};

export default userService;
