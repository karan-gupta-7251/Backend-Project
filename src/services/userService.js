class UserService {
    constructor() {
        this.users = new Map();
    }

    create(id, password) {
        if (this.users.has(id)) {
            return null; 
        }
        const newUser = { id, password };
        this.users.set(id, newUser);
        return newUser;
    }

    getById(id) {
        return this.users.get(id) || null; 
    }

    getAll() {
        return Array.from(this.users.values());
    }

    deleteById(id) {
        return this.users.delete(id); 
    }
}


module.exports = new UserService();