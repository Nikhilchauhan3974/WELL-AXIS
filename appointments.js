// Appointment Management
document.addEventListener('DOMContentLoaded', function() {
    
    // Notification function
    function showNotification(message, type) {
        // Remove any existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideInRight 0.3s ease-out, fadeOut 0.5s ease-out 2.5s forwards;
                display: flex;
                align-items: center;
                max-width: 300px;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .notification-success {
                background-color: #28a745;
            }
            
            .notification-error {
                background-color: #dc3545;
            }
            
            .notification-warning {
                background-color: #ffc107;
                color: #212529;
            }
            
            .notification-info {
                background-color: #17a2b8;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add to document
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
    
    // Make showNotification globally available
    window.showNotification = showNotification;
    
    // Function to automatically add appointment data to patient records
    function addAppointmentToPatientRecords(appointment) {
        // Get existing records from localStorage or initialize empty array
        let records = JSON.parse(localStorage.getItem('patientRecords')) || [];
        
        // Generate a patient ID based on patient name
        const patientId = "PAT-" + appointment.patientName.replace(/\s+/g, '').substring(0, 8).toUpperCase();
        
        // Create a new record based on the appointment
        const newRecord = {
            id: records.length > 0 ? Math.max(...records.map(r => r.id)) + 1 : 1,
            patientName: appointment.patientName,
            patientId: patientId,
            date: appointment.dateTime.split('T')[0], // Extract date part
            diagnosis: `Appointment with ${appointment.doctor}`,
            prescription: "Appointment scheduled. Please follow doctor's instructions.",
            doctorName: appointment.doctor,
            notes: `Appointment status: ${appointment.status}. Scheduled for ${new Date(appointment.dateTime).toLocaleString('en-IN')}`,
            reportImage: ""
        };
        
        // Add the new record to the records array
        records.push(newRecord);
        
        // Save updated records to localStorage
        localStorage.setItem('patientRecords', JSON.stringify(records));
        
        console.log(`Added appointment record for ${appointment.patientName}`);
    }
    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        window.location.href = 'login.html';
        return;
    }

    // Initialize with empty appointments array
    let appointments = [];
    
    // Populate doctor dropdown dynamically
    function populateDoctorDropdown() {
        const doctorSelect = document.getElementById('doctor');
        if (doctorSelect) {
            // Clear existing options except the first one
            while (doctorSelect.options.length > 1) {
                doctorSelect.remove(1);
            }
            
            // Get doctor mappings from localStorage
            const doctorMappings = JSON.parse(localStorage.getItem('doctorMappings')) || {};
            
            // Get users to find doctor specializations
            const users = JSON.parse(localStorage.getItem('users')) || {};
            
            // Add doctors to the dropdown
            Object.keys(doctorMappings).forEach(username => {
                const doctorFullName = doctorMappings[username];
                const user = users[username];
                
                if (user && user.specialization) {
                    // Create doctor name with specialization
                    const doctorOptionName = `${doctorFullName} (${user.specialization})`;
                    const option = document.createElement('option');
                    option.value = doctorOptionName;
                    option.textContent = doctorOptionName;
                    doctorSelect.appendChild(option);
                }
            });
            
            // If no doctors found, add sample doctors for demo purposes
            if (doctorSelect.options.length <= 1) {
                const sampleDoctors = [
                    'Dr. Ramesh Gupta (Cardiology)',
                    'Dr. Sunita Rao (Neurology)',
                    'Dr. Vijay Kumar (Pediatrics)',
                    'Dr. Anil Sharma (Orthopedics)',
                    'Dr. Meena Iyer (Dermatology)'
                ];
                
                sampleDoctors.forEach(doctor => {
                    const option = document.createElement('option');
                    option.value = doctor;
                    option.textContent = doctor;
                    doctorSelect.appendChild(option);
                });
            }
        }
    }
    
    // Load appointments from localStorage or initialize with sample data
    appointments = JSON.parse(localStorage.getItem('appointments')) || [
        {
            id: 1,
            patientName: "Ritik Kumar",
            doctor: "Dr. Ramesh Gupta (Cardiology)",
            dateTime: "2023-12-20T10:00",
            status: "confirmed"
        },
        {
            id: 2,
            patientName: "Ritik Kumar",
            doctor: "Dr. Sunita Rao (Neurology)",
            dateTime: "2023-12-25T14:30",
            status: "pending"
        },
        {
            id: 3,
            patientName: "Ritik Kumar",
            doctor: "Dr. Neha Reddy (General Medicine)",
            dateTime: "2024-01-05T11:00",
            status: "confirmed"
        },
        {
            id: 4,
            patientName: "Ritik Kumar",
            doctor: "Dr. Vikas Jain (Pulmonology)",
            dateTime: "2024-01-15T16:00",
            status: "pending"
        },
        {
            id: 5,
            patientName: "John Doe",
            doctor: "Dr. Sarah Johnson (General Practitioner)",
            dateTime: "2023-12-20T10:00",
            status: "pending"
        }
    ];

    // DOM Elements
    const appointmentsTableBody = document.getElementById('appointmentsTableBody');
    const appointmentModal = document.getElementById('appointmentModal');
    const appointmentForm = document.getElementById('appointmentForm');
    const scheduleAppointmentBtn = document.getElementById('scheduleAppointmentBtn');
    const closeModal = document.querySelector('#appointmentModal .close');

    // Display appointments in table
    function displayAppointments(appointmentsToShow) {
        appointmentsTableBody.innerHTML = '';
        
        appointmentsToShow.forEach(appointment => {
            const date = new Date(appointment.dateTime);
            const formattedDate = date.toLocaleDateString('en-IN');
            const formattedTime = date.toLocaleTimeString('en-IN', {hour: '2-digit', minute:'2-digit'});
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${appointment.patientName}</td>
                <td>${appointment.doctor}</td>
                <td>${formattedDate} at ${formattedTime}</td>
                <td><span class="status ${appointment.status.toLowerCase()}">${appointment.status}</span></td>
                <td>
                    <button class="btn btn-secondary view-btn" data-id="${appointment.id}">View</button>
                    ${(loggedInUser.role === 'doctor' || loggedInUser.role === 'admin') ? 
                        `<button class="btn btn-success accept-btn" data-id="${appointment.id}">Accept</button>
                         <button class="btn btn-danger reject-btn" data-id="${appointment.id}">Reject</button>` : ''}
                    <button class="btn btn-secondary edit-btn" data-id="${appointment.id}">Edit</button>
                    <button class="btn btn-secondary delete-btn" data-id="${appointment.id}">Delete</button>
                </td>
            `;
            appointmentsTableBody.appendChild(row);
        });

        // Add event listeners to action buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            // Remove any existing event listeners to prevent duplicates
            const clone = btn.cloneNode(true);
            btn.parentNode.replaceChild(clone, btn);
            
            clone.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                viewAppointment(id);
            });
        });

        document.querySelectorAll('.edit-btn').forEach(btn => {
            // Remove any existing event listeners to prevent duplicates
            const clone = btn.cloneNode(true);
            btn.parentNode.replaceChild(clone, btn);
            
            clone.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                editAppointment(id);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            // Remove any existing event listeners to prevent duplicates
            const clone = btn.cloneNode(true);
            btn.parentNode.replaceChild(clone, btn);
            
            clone.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                deleteAppointment(id);
            });
        });
        
        // Add event listeners for accept/reject buttons (for doctors)
        if (loggedInUser.role === 'doctor' || loggedInUser.role === 'admin') {
            document.querySelectorAll('.accept-btn').forEach(btn => {
                // Remove any existing event listeners to prevent duplicates
                const clone = btn.cloneNode(true);
                btn.parentNode.replaceChild(clone, btn);
                
                clone.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    console.log('Accept button clicked for appointment ID:', id);
                    acceptAppointment(id);
                });
            });
            
            document.querySelectorAll('.reject-btn').forEach(btn => {
                // Remove any existing event listeners to prevent duplicates
                const clone = btn.cloneNode(true);
                btn.parentNode.replaceChild(clone, btn);
                
                clone.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    console.log('Reject button clicked for appointment ID:', id);
                    rejectAppointment(id);
                });
            });
        }
    }

    // View appointment details
    function viewAppointment(id) {
        const appointment = appointments.find(a => a.id === id);
        if (appointment) {
            appointmentModal.style.display = 'block';
            document.getElementById('modalTitle').textContent = 'View Appointment';
            
            // Populate form fields
            document.getElementById('appointmentId').value = appointment.id;
            document.getElementById('patientName').value = appointment.patientName;
            document.getElementById('doctor').value = appointment.doctor;
            document.getElementById('dateTime').value = appointment.dateTime;
            document.getElementById('status').value = appointment.status;
            
            // Show/hide doctor actions based on user role
            const doctorActions = document.getElementById('doctorActions');
            if (loggedInUser.role === 'doctor' || loggedInUser.role === 'admin') {
                doctorActions.style.display = 'block';
                
                // Set up event listeners for accept/reject buttons
                document.getElementById('acceptBtn').onclick = function() {
                    acceptAppointment(id);
                    appointmentModal.style.display = 'none';
                };
                
                document.getElementById('rejectBtn').onclick = function() {
                    rejectAppointment(id);
                    appointmentModal.style.display = 'none';
                };
            } else {
                doctorActions.style.display = 'none';
            }
            
            // Hide save button for view mode
            appointmentForm.querySelector('button[type="submit"]').style.display = 'none';
            
            // Disable form fields
            const inputs = appointmentForm.querySelectorAll('input, select');
            inputs.forEach(input => {
                input.disabled = true;
            });
            
            // If user is a patient, ensure patient name field is disabled
            if (loggedInUser.role === 'patient') {
                document.getElementById('patientName').disabled = true;
            }
        }
    }

    // Edit appointment
    function editAppointment(id) {
        const appointment = appointments.find(a => a.id === id);
        if (appointment) {
            appointmentModal.style.display = 'block';
            document.getElementById('modalTitle').textContent = 'Edit Appointment';
            
            // Populate form fields
            document.getElementById('appointmentId').value = appointment.id;
            document.getElementById('patientName').value = appointment.patientName;
            document.getElementById('doctor').value = appointment.doctor;
            document.getElementById('dateTime').value = appointment.dateTime;
            document.getElementById('status').value = appointment.status;
            
            // Show/hide doctor actions based on user role
            const doctorActions = document.getElementById('doctorActions');
            if (loggedInUser.role === 'doctor' || loggedInUser.role === 'admin') {
                doctorActions.style.display = 'block';
                
                // Set up event listeners for accept/reject buttons
                document.getElementById('acceptBtn').onclick = function() {
                    acceptAppointment(id);
                    appointmentModal.style.display = 'none';
                };
                
                document.getElementById('rejectBtn').onclick = function() {
                    rejectAppointment(id);
                    appointmentModal.style.display = 'none';
                };
            } else {
                doctorActions.style.display = 'none';
            }
            
            // If user is a patient, disable patient name field
            if (loggedInUser.role === 'patient') {
                document.getElementById('patientName').disabled = true;
            } else {
                document.getElementById('patientName').disabled = false;
            }
            
            // Show save button
            appointmentForm.querySelector('button[type="submit"]').style.display = 'block';
            
            // Enable form fields
            const inputs = appointmentForm.querySelectorAll('input, select');
            inputs.forEach(input => {
                // Don't enable patient name field if it should be disabled for patients
                if (input.id !== 'patientName' || !document.getElementById('patientName').disabled) {
                    input.disabled = false;
                }
            });
        }
    }

    // Delete appointment
    function deleteAppointment(id) {
        if (confirm('Are you sure you want to delete this appointment?')) {
            appointments = appointments.filter(appointment => appointment.id !== id);
            displayAppointments(appointments);
            // Save appointments to localStorage
            localStorage.setItem('appointments', JSON.stringify(appointments));
            showNotification('Appointment deleted successfully!', 'success');
        }
    }
    
    // Accept appointment (for doctors)
    function acceptAppointment(id) {
        console.log('acceptAppointment called with ID:', id);
        const appointment = appointments.find(a => a.id === id);
        console.log('Found appointment:', appointment);
        if (appointment) {
            // Check if the logged in user is the assigned doctor or an admin
            let isAuthorized = false;
            console.log('Checking authorization for accept. User role:', loggedInUser.role, 'Username:', loggedInUser.username);
            if (loggedInUser.role === 'admin') {
                isAuthorized = true;
                console.log('Admin user, authorized');
            } else if (loggedInUser.role === 'doctor') {
                // Check if the logged in user is the assigned doctor
                console.log('Doctor check. Appointment doctor:', appointment.doctor);
                
                // First, try to get the doctor's full name from the mapping
                const doctorMappings = JSON.parse(localStorage.getItem('doctorMappings')) || {};
                const doctorFullName = doctorMappings[loggedInUser.username];
                console.log('Doctor full name from mapping:', doctorFullName);
                
                if (doctorFullName) {
                    // Check if the appointment doctor matches the logged in doctor's full name
                    if (appointment.doctor === doctorFullName || appointment.doctor.startsWith(doctorFullName)) {
                        isAuthorized = true;
                        console.log('Exact doctor name match found');
                    }
                }
                
                // If no mapping or mapping didn't match, try other methods
                if (!isAuthorized) {
                    // Direct username match
                    if (appointment.doctor.includes(loggedInUser.username)) {
                        isAuthorized = true;
                        console.log('Direct username match found');
                    } 
                    
                    // Check if doctor name contains username (case insensitive)
                    if (!isAuthorized && appointment.doctor.toLowerCase().includes(loggedInUser.username.toLowerCase())) {
                        isAuthorized = true;
                        console.log('Case-insensitive username match found');
                    }
                    
                    // Try to parse doctor name and match
                    if (!isAuthorized) {
                        const doctorNameMatch = appointment.doctor.match(/Dr\.\s*([^(]+)/);
                        console.log('Doctor name match result:', doctorNameMatch);
                        if (doctorNameMatch) {
                            const doctorName = doctorNameMatch[1].trim();
                            console.log('Parsed doctor name:', doctorName);
                            if (doctorName.includes(loggedInUser.username) || 
                                loggedInUser.username.includes(doctorName) ||
                                doctorName.toLowerCase().includes(loggedInUser.username.toLowerCase()) ||
                                loggedInUser.username.toLowerCase().includes(doctorName.toLowerCase())) {
                                isAuthorized = true;
                                console.log('Parsed name match found');
                            }
                        }
                    }
                    
                    // If still not authorized, try a more relaxed match
                    if (!isAuthorized) {
                        // Split the username and try to match parts
                        const usernameParts = loggedInUser.username.split(' ');
                        for (const part of usernameParts) {
                            if (part.length > 2 && appointment.doctor.includes(part)) {
                                isAuthorized = true;
                                console.log('Partial name match found:', part);
                                break;
                            }
                        }
                    }
                }
            }
            
            console.log('Final authorization result for accept:', isAuthorized);
            if (isAuthorized) {
                appointment.status = 'confirmed';
                displayAppointments(appointments);
                // Save appointments to localStorage
                localStorage.setItem('appointments', JSON.stringify(appointments));
                showNotification('Appointment accepted successfully!', 'success');
                
                // Automatically add appointment data to patient records
                addAppointmentToPatientRecords(appointment);
            } else {
                showNotification('You are not authorized to accept this appointment.', 'error');
            }
        }
    }
    
    // Reject appointment (for doctors)
    function rejectAppointment(id) {
        console.log('rejectAppointment called with ID:', id);
        const appointment = appointments.find(a => a.id === id);
        console.log('Found appointment:', appointment);
        if (appointment) {
            // Check if the logged in user is the assigned doctor or an admin
            let isAuthorized = false;
            console.log('Checking authorization for reject. User role:', loggedInUser.role, 'Username:', loggedInUser.username);
            if (loggedInUser.role === 'admin') {
                isAuthorized = true;
                console.log('Admin user, authorized');
            } else if (loggedInUser.role === 'doctor') {
                // Check if the logged in user is the assigned doctor
                console.log('Doctor check. Appointment doctor:', appointment.doctor);
                
                // First, try to get the doctor's full name from the mapping
                const doctorMappings = JSON.parse(localStorage.getItem('doctorMappings')) || {};
                const doctorFullName = doctorMappings[loggedInUser.username];
                console.log('Doctor full name from mapping:', doctorFullName);
                
                if (doctorFullName) {
                    // Check if the appointment doctor matches the logged in doctor's full name
                    if (appointment.doctor === doctorFullName || appointment.doctor.startsWith(doctorFullName)) {
                        isAuthorized = true;
                        console.log('Exact doctor name match found');
                    }
                }
                
                // If no mapping or mapping didn't match, try other methods
                if (!isAuthorized) {
                    // Direct username match
                    if (appointment.doctor.includes(loggedInUser.username)) {
                        isAuthorized = true;
                        console.log('Direct username match found');
                    } 
                    
                    // Check if doctor name contains username (case insensitive)
                    if (!isAuthorized && appointment.doctor.toLowerCase().includes(loggedInUser.username.toLowerCase())) {
                        isAuthorized = true;
                        console.log('Case-insensitive username match found');
                    }
                    
                    // Try to parse doctor name and match
                    if (!isAuthorized) {
                        const doctorNameMatch = appointment.doctor.match(/Dr\.\s*([^(]+)/);
                        console.log('Doctor name match result:', doctorNameMatch);
                        if (doctorNameMatch) {
                            const doctorName = doctorNameMatch[1].trim();
                            console.log('Parsed doctor name:', doctorName);
                            if (doctorName.includes(loggedInUser.username) || 
                                loggedInUser.username.includes(doctorName) ||
                                doctorName.toLowerCase().includes(loggedInUser.username.toLowerCase()) ||
                                loggedInUser.username.toLowerCase().includes(doctorName.toLowerCase())) {
                                isAuthorized = true;
                                console.log('Parsed name match found');
                            }
                        }
                    }
                    
                    // If still not authorized, try a more relaxed match
                    if (!isAuthorized) {
                        // Split the username and try to match parts
                        const usernameParts = loggedInUser.username.split(' ');
                        for (const part of usernameParts) {
                            if (part.length > 2 && appointment.doctor.includes(part)) {
                                isAuthorized = true;
                                console.log('Partial name match found:', part);
                                break;
                            }
                        }
                    }
                }
            }
            
            console.log('Final authorization result for reject:', isAuthorized);
            if (isAuthorized) {
                appointment.status = 'rejected';
                displayAppointments(appointments);
                // Save appointments to localStorage
                localStorage.setItem('appointments', JSON.stringify(appointments));
                showNotification('Appointment rejected successfully!', 'success');
            } else {
                showNotification('You are not authorized to reject this appointment.', 'error');
            }
        }
    }

    // Schedule new appointment
    scheduleAppointmentBtn.addEventListener('click', function() {
        appointmentModal.style.display = 'block';
        document.getElementById('modalTitle').textContent = 'Schedule Appointment';
        
        // Clear form fields
        appointmentForm.reset();
        document.getElementById('appointmentId').value = '';
        
        // Automatically set patient name if user is a patient
        if (loggedInUser.role === 'patient') {
            // For demo purposes, if the logged in user is ritik.kumar, set patient name to Ritik Kumar
            if (loggedInUser.username === 'ritik.kumar') {
                document.getElementById('patientName').value = 'Ritik Kumar';
                // Disable patient name field for patients
                document.getElementById('patientName').disabled = true;
            } else {
                document.getElementById('patientName').value = loggedInUser.username;
                // Disable patient name field for patients
                document.getElementById('patientName').disabled = true;
            }
        }
        
        // Show save button
        appointmentForm.querySelector('button[type="submit"]').style.display = 'block';
        
        // Enable form fields
        const inputs = appointmentForm.querySelectorAll('input, select');
        inputs.forEach(input => {
            // Don't enable patient name field if it's disabled for patients
            if (input.id !== 'patientName' || !input.disabled) {
                input.disabled = false;
            }
        });
    });

    // Close modal
    closeModal.addEventListener('click', function() {
        appointmentModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === appointmentModal) {
            appointmentModal.style.display = 'none';
        }
    });

    // Handle form submission
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('appointmentId').value;
        const patientName = document.getElementById('patientName').value;
        const doctor = document.getElementById('doctor').value;
        const dateTime = document.getElementById('dateTime').value;
        const status = document.getElementById('status').value;
        
        if (patientName && doctor && dateTime && status) {
            if (id) {
                // Edit existing appointment
                const index = appointments.findIndex(appointment => appointment.id == id);
                if (index !== -1) {
                    appointments[index] = {
                        id: parseInt(id),
                        patientName,
                        doctor,
                        dateTime,
                        status
                    };
                }
            } else {
                // Add new appointment
                const newId = appointments.length > 0 ? Math.max(...appointments.map(a => a.id)) + 1 : 1;
                const newAppointment = {
                    id: newId,
                    patientName,
                    doctor,
                    dateTime,
                    status
                };
                appointments.push(newAppointment);
                
                // Automatically add appointment data to patient records
                addAppointmentToPatientRecords(newAppointment);
            }
            
            displayAppointments(appointments);
            // Save appointments to localStorage
            localStorage.setItem('appointments', JSON.stringify(appointments));
            appointmentModal.style.display = 'none';
            showNotification('Appointment saved successfully!', 'success');
        } else {
            showNotification('Please fill in all required fields', 'warning');
        }
    });

    // Populate doctor dropdown
    populateDoctorDropdown();
    
    // Initial display
    // If user is a patient, show only their appointments
    if (loggedInUser.role === 'patient') {
        // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's appointments
        if (loggedInUser.username === 'ritik.kumar') {
            const patientAppointments = appointments.filter(appointment => appointment.patientName === 'Ritik Kumar');
            displayAppointments(patientAppointments);
        } else {
            const patientAppointments = appointments.filter(appointment => appointment.patientName === loggedInUser.username);
            displayAppointments(patientAppointments);
        }
    } else {
        displayAppointments(appointments);
    }

    // Search functionality
    document.getElementById('searchAppointments').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        let filteredAppointments = appointments.filter(appointment => 
            appointment.patientName.toLowerCase().includes(searchTerm) ||
            appointment.doctor.toLowerCase().includes(searchTerm) ||
            appointment.status.toLowerCase().includes(searchTerm)
        );
        
        // If user is a patient, show only their appointments even when searching
        if (loggedInUser.role === 'patient') {
            // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's appointments
            if (loggedInUser.username === 'ritik.kumar') {
                filteredAppointments = filteredAppointments.filter(appointment => appointment.patientName === 'Ritik Kumar');
            } else {
                filteredAppointments = filteredAppointments.filter(appointment => appointment.patientName === loggedInUser.username);
            }
        }
        
        displayAppointments(filteredAppointments);
    });

    // Filter by status
    document.getElementById('filterStatus').addEventListener('change', function(e) {
        const status = e.target.value;
        const searchTerm = document.getElementById('searchAppointments').value.toLowerCase();
        
        let filteredAppointments = appointments;
        if (status) {
            filteredAppointments = appointments.filter(appointment => 
                appointment.status.toLowerCase() === status.toLowerCase()
            );
        }
        
        if (searchTerm) {
            filteredAppointments = filteredAppointments.filter(appointment => 
                appointment.patientName.toLowerCase().includes(searchTerm) ||
                appointment.doctor.toLowerCase().includes(searchTerm)
            );
        }
        
        // If user is a patient, show only their appointments even when filtering
        if (loggedInUser.role === 'patient') {
            // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's appointments
            if (loggedInUser.username === 'ritik.kumar') {
                filteredAppointments = filteredAppointments.filter(appointment => appointment.patientName === 'Ritik Kumar');
            } else {
                filteredAppointments = filteredAppointments.filter(appointment => appointment.patientName === loggedInUser.username);
            }
        }
        
        displayAppointments(filteredAppointments);
    });
    
    // Listen for new doctor registrations
    window.addEventListener('doctorRegistered', function(event) {
        // Repopulate the doctor dropdown when a new doctor registers
        populateDoctorDropdown();
    });
    
    // Set active link in navbar
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});