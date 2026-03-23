// JSON File-based Database Service
class JSONFileDatabase {
  constructor() {
    this.DATABASE_KEY = 'appointment_system_db';
    this.initializeDatabase();
  }

  // Initialize database with default data
  initializeDatabase() {
    if (!localStorage.getItem(this.DATABASE_KEY)) {
      const defaultData = {
        appointments: [],
        users: [
          {
            id: 'admin-1',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
            name: 'Admin User'
          }
        ],
        currentUser: null
      };
      localStorage.setItem(this.DATABASE_KEY, JSON.stringify(defaultData));
    }
  }

  // Get entire database
  getDatabase() {
    const data = localStorage.getItem(this.DATABASE_KEY);
    return data ? JSON.parse(data) : { appointments: [], users: [], currentUser: null };
  }

  // Save entire database
  saveDatabase(data) {
    localStorage.setItem(this.DATABASE_KEY, JSON.stringify(data));
  }

  // Appointments CRUD operations
  async getAppointments() {
    const db = this.getDatabase();
    return db.appointments.map(apt => ({
      ...apt,
      createdAt: new Date(apt.createdAt)
    }));
  }

  async addAppointment(appointmentData) {
    const db = this.getDatabase();
    const newAppointment = {
      id: Date.now().toString(),
      ...appointmentData,
      createdAt: new Date().toISOString(),
      status: appointmentData.status || 'pending'
    };
    db.appointments.push(newAppointment);
    this.saveDatabase(db);
    return newAppointment;
  }

  async updateAppointment(id, updateData) {
    const db = this.getDatabase();
    const index = db.appointments.findIndex(apt => apt.id === id);
    if (index !== -1) {
      db.appointments[index] = { ...db.appointments[index], ...updateData };
      this.saveDatabase(db);
      return db.appointments[index];
    }
    throw new Error('Appointment not found');
  }

  async deleteAppointment(id) {
    const db = this.getDatabase();
    const initialLength = db.appointments.length;
    db.appointments = db.appointments.filter(apt => apt.id !== id);
    if (db.appointments.length < initialLength) {
      this.saveDatabase(db);
      return true;
    }
    throw new Error('Appointment not found');
  }

  // Authentication operations
  async loginUser(email, password) {
    const db = this.getDatabase();
    const user = db.users.find(u => u.email === email && u.password === password);

    if (user) {
      // Store current user session
      const userSession = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        loginTime: new Date().toISOString()
      };
      db.currentUser = userSession;
      this.saveDatabase(db);
      return userSession;
    }
    throw new Error('Invalid email or password');
  }

  async logoutUser() {
    const db = this.getDatabase();
    db.currentUser = null;
    this.saveDatabase(db);
  }

  getCurrentUser() {
    const db = this.getDatabase();
    return db.currentUser;
  }

  isAuthenticated() {
    return this.getCurrentUser() !== null;
  }

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'admin';
  }

  // JSON File operations
  exportToJSON() {
    const db = this.getDatabase();
    const dataStr = JSON.stringify(db, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'appointment_database.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return db;
  }

  importFromJSON(jsonData) {
    try {
      const parsedData = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;

      // Validate structure
      if (!parsedData.appointments || !Array.isArray(parsedData.appointments)) {
        throw new Error('Invalid JSON structure: missing appointments array');
      }
      if (!parsedData.users || !Array.isArray(parsedData.users)) {
        throw new Error('Invalid JSON structure: missing users array');
      }

      this.saveDatabase(parsedData);
      console.log('Database imported successfully');
      return parsedData;
    } catch (error) {
      console.error('Error importing JSON:', error);
      throw error;
    }
  }

  // Clear all data
  clearAllData() {
    localStorage.removeItem(this.DATABASE_KEY);
    this.initializeDatabase();
  }

  // Get database as JSON string
  getDatabaseAsJSON() {
    const db = this.getDatabase();
    return JSON.stringify(db, null, 2);
  }
}

// Create and export a singleton instance
export const jsonDB = new JSONFileDatabase();

// Export individual functions for Firebase-like API
export const db = jsonDB;
export const auth = {
  get currentUser() {
    return jsonDB.getCurrentUser();
  },
  signInWithEmailAndPassword: async (authInstance, email, password) => {
    const user = await jsonDB.loginUser(email, password);
    return { user };
  },
  signOut: () => jsonDB.logoutUser()
};

// Export additional JSON file functions
export const jsonFileOps = {
  exportDatabase: () => jsonDB.exportToJSON(),
  importDatabase: (jsonData) => jsonDB.importFromJSON(jsonData),
  getDatabaseJSON: () => jsonDB.getDatabaseAsJSON(),
  clearDatabase: () => jsonDB.clearAllData()
};