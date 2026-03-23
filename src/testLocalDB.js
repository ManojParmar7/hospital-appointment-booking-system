// Test script to verify JSON File Database functionality
// Run this in browser console to test the JSON database

import { jsonDB, jsonFileOps } from "./localStorage.js";

// Test appointment booking
async function testAppointmentBooking() {
  console.log("Testing appointment booking...");

  try {
    // Add a test appointment
    const appointment = await jsonDB.addAppointment({
      name: "Test User",
      email: "test@example.com",
      date: "2024-12-25",
      time: "10:00",
      service: "Consultation",
      status: "pending",
    });

    console.log("Appointment added:", appointment);

    // Get all appointments
    const appointments = await jsonDB.getAppointments();
    console.log("All appointments:", appointments);

    // Update appointment status
    await jsonDB.updateAppointment(appointment.id, { status: "attended" });
    console.log("Appointment updated");

    // Delete appointment
    await jsonDB.deleteAppointment(appointment.id);
    console.log("Appointment deleted");
  } catch (error) {
    console.error("Error in appointment test:", error);
  }
}

// Test authentication
async function testAuthentication() {
  console.log("Testing authentication...");

  try {
    // Test login with default admin
    const user = await jsonDB.loginUser("admin@example.com", "admin123");
    console.log("Login successful:", user);

    // Check current user
    const currentUser = jsonDB.getCurrentUser();
    console.log("Current user:", currentUser);

    // Check authentication status
    console.log("Is authenticated:", jsonDB.isAuthenticated());
    console.log("Is admin:", jsonDB.isAdmin());

    // Logout
    await jsonDB.logoutUser();
    console.log("Logged out");

    // Check after logout
    console.log("Is authenticated after logout:", jsonDB.isAuthenticated());
  } catch (error) {
    console.error("Error in authentication test:", error);
  }
}

// Test JSON file operations
function testJSONOperations() {
  console.log("Testing JSON file operations...");

  try {
    // Get database as JSON string
    const jsonString = jsonFileOps.getDatabaseJSON();
    console.log("Database JSON:", jsonString);

    // Note: Export and Import require user interaction
    console.log("Export/Import functions available:");
    console.log("- jsonFileOps.exportDatabase() - Downloads JSON file");
    console.log(
      "- jsonFileOps.importDatabase(jsonString) - Imports from JSON string",
    );
    console.log("- jsonFileOps.clearDatabase() - Clears all data");
  } catch (error) {
    console.error("Error in JSON operations test:", error);
  }
}

// Run tests
window.testJSONDB = async function () {
  console.log("🧪 Testing JSON File Database System");
  console.log("=====================================");

  await testAppointmentBooking();
  console.log("---");
  await testAuthentication();
  console.log("---");
  testJSONOperations();

  console.log("🎉 All tests completed!");
};

// Export for use in console
window.jsonDB = jsonDB;
window.jsonFileOps = jsonFileOps;
