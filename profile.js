// Profile Page Handling
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        window.location.href = 'login.html';
        return;
    }

    // Get detailed user information
    const users = JSON.parse(localStorage.getItem('users')) || {};
    const userDetails = users[loggedInUser.username] || {};

    // Display user information
    document.getElementById('userName').textContent = loggedInUser.username;
    document.getElementById('userRole').textContent = loggedInUser.role.charAt(0).toUpperCase() + loggedInUser.role.slice(1);
    document.getElementById('uniqueId').textContent = loggedInUser.uniqueId;
    
    // Display detailed user information if available
    if (userDetails.firstName && userDetails.lastName) {
        document.getElementById('fullName').textContent = `${userDetails.firstName} ${userDetails.lastName}`;
    } else {
        document.getElementById('fullName').textContent = loggedInUser.username;
    }
    
    document.getElementById('email').textContent = userDetails.email || 'Not provided';
    document.getElementById('phone').textContent = userDetails.phone || 'Not provided';
    
    // Format date of birth
    if (userDetails.dob) {
        const dobDate = new Date(userDetails.dob);
        document.getElementById('dob').textContent = dobDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } else {
        document.getElementById('dob').textContent = 'Not provided';
    }
    
    document.getElementById('gender').textContent = userDetails.gender || 'Not provided';
    document.getElementById('address').textContent = userDetails.address || 'Not provided';
    document.getElementById('bloodGroup').textContent = userDetails.bloodGroup || 'Not provided';
    document.getElementById('emergencyContact').textContent = userDetails.emergencyContact || 'Not provided';
    document.getElementById('emergencyPhone').textContent = userDetails.emergencyPhone || 'Not provided';
    
    // Format and display member since date
    const memberSinceDate = new Date(loggedInUser.timestamp);
    document.getElementById('memberSince').textContent = memberSinceDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Generate QR code
    const qrCodeContainer = document.getElementById('qrCode');
    if (qrCodeContainer) {
        // Clear any existing content
        qrCodeContainer.innerHTML = '';
        
        // Create QR code
        new QRCode(qrCodeContainer, {
            text: loggedInUser.uniqueId,
            width: 128,
            height: 128,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    // Download QR code button
    document.getElementById('downloadQrBtn').addEventListener('click', function() {
        const qrCanvas = document.querySelector('#qrCode canvas');
        if (qrCanvas) {
            const link = document.createElement('a');
            link.download = `${loggedInUser.uniqueId}_qrcode.png`;
            link.href = qrCanvas.toDataURL('image/png');
            link.click();
        } else {
            alert('QR code not available for download.');
        }
    });

    // Print profile button
    document.getElementById('printProfileBtn').addEventListener('click', function() {
        window.print();
    });

    // Load patient-specific records and appointments if user is a patient
    if (loggedInUser.role === 'patient') {
        // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's records
        if (loggedInUser.username === 'ritik.kumar') {
            loadPatientRecords('Ritik Kumar');
            loadPatientAppointments('Ritik Kumar');
        } else if (loggedInUser.username === 'john.doe') {
            // Load sample data for John Doe
            loadPatientRecords('John Doe');
            loadPatientAppointments('John Doe');
        } else {
            // For any other patient, create generic sample data based on their name
            const fullName = (userDetails.firstName && userDetails.lastName) ? 
                `${userDetails.firstName} ${userDetails.lastName}` : loggedInUser.username;
            loadPatientRecords(fullName);
            loadPatientAppointments(fullName);
        }
    } else {
        // Hide records and appointments sections for non-patients
        const sectionContainers = document.querySelectorAll('.section-container');
        sectionContainers.forEach(container => {
            container.style.display = 'none';
        });
    }

    // Set active link in navbar
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Sign out functionality
    const signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Clear user session
            localStorage.removeItem('loggedInUser');
            // Redirect to homepage
            window.location.href = 'homepage.html';
        });
    }
});

// Load patient-specific medical records
function loadPatientRecords(patientName) {
    // First, try to get records from localStorage
    let patientRecords = JSON.parse(localStorage.getItem('patientRecords')) || [];
    
    // Get logged in user's unique ID
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    
    // Filter records for this specific patient by unique ID
    let patientSpecificRecords = [];
    
    if (loggedInUser && loggedInUser.uniqueId) {
        // Filter by patient's unique ID
        patientSpecificRecords = patientRecords.filter(record => record.patientId === loggedInUser.uniqueId);
    } else {
        // Fallback to filtering by patient name if unique ID is not available
        patientSpecificRecords = patientRecords.filter(record => record.patientName === patientName);
    }
    
    // If no records found in localStorage, generate sample data
    if (patientSpecificRecords.length === 0) {
        // Use the logged in user's unique ID if available, otherwise generate one
        let patientId = "PAT-" + patientName.replace(/\s+/g, '').substring(0, 8).toUpperCase();
        if (loggedInUser && loggedInUser.uniqueId) {
            patientId = loggedInUser.uniqueId;
        }
        
        // Check if this is for John Doe and provide appropriate sample data
        if (patientName === "John Doe") {
            patientSpecificRecords = [
                {
                    id: 1,
                    patientName: "John Doe",
                    patientId: "PAT-ABC123",
                    date: "2023-12-01",
                    diagnosis: "Annual Physical Checkup",
                    prescription: "Multivitamin supplement daily",
                    doctorName: "Dr. Sarah Johnson",
                    notes: "Patient is in good health. Normal blood pressure and cholesterol levels. Advised to continue regular exercise.",
                    reportImage: ""
                },
                {
                    id: 2,
                    patientName: "John Doe",
                    patientId: "PAT-ABC123",
                    date: "2023-10-15",
                    diagnosis: "Seasonal Allergies",
                    prescription: "Loratadine 10mg daily as needed",
                    doctorName: "Dr. Michael Chen",
                    notes: "Patient experiencing sneezing and itchy eyes due to pollen. Prescribed antihistamine.",
                    reportImage: ""
                },
                {
                    id: 3,
                    patientName: "John Doe",
                    patientId: "PAT-ABC123",
                    date: "2023-08-22",
                    diagnosis: "Minor Sprain",
                    prescription: "Ibuprofen 200mg every 6 hours as needed",
                    doctorName: "Dr. Emily Rodriguez",
                    notes: "Patient twisted ankle during jog. Swelling and mild pain. Prescribed rest and anti-inflammatory.",
                    reportImage: ""
                }
            ];
        } else if (patientName === "Ritik Kumar") {
            // Original Ritik Kumar data
            patientSpecificRecords = [
                {
                    id: 1,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-12-01",
                    diagnosis: "Hypertension",
                    prescription: "Telmisartan 40mg daily",
                    doctorName: "Dr. Priya Sharma",
                    notes: "Patient advised to reduce salt intake and monitor BP regularly. Follow-up in 3 months.",
                    reportImage: ""
                },
                {
                    id: 2,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-11-15",
                    diagnosis: "Common Cold",
                    prescription: "Paracetamol 500mg as needed, 3 times daily for 5 days",
                    doctorName: "Dr. Amit Verma",
                    notes: "Rest and plenty of fluids recommended. Patient showed improvement in 3 days.",
                    reportImage: ""
                },
                {
                    id: 3,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-10-22",
                    diagnosis: "Allergic Rhinitis",
                    prescription: "Cetirizine 10mg daily for 2 weeks",
                    doctorName: "Dr. Neha Reddy",
                    notes: "Avoid allergens, use air purifier at home. Symptoms improved with medication.",
                    reportImage: ""
                },
                {
                    id: 4,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-09-05",
                    diagnosis: "Acute Bronchitis",
                    prescription: "Azithromycin 500mg once daily for 5 days",
                    doctorName: "Dr. Vikas Jain",
                    notes: "Chest X-ray showed no consolidation. Steam inhalation recommended. Patient recovered fully.",
                    reportImage: ""
                },
                {
                    id: 5,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-07-18",
                    diagnosis: "Gastritis",
                    prescription: "Omeprazole 20mg twice daily before meals for 2 weeks",
                    doctorName: "Dr. Sunita Rao",
                    notes: "Patient complained of stomach pain and acidity. Advised to avoid spicy food. Symptoms resolved.",
                    reportImage: ""
                },
                {
                    id: 6,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-05-30",
                    diagnosis: "Migraine",
                    prescription: "Sumatriptan 50mg as needed for headache, Max 2 tablets per week",
                    doctorName: "Dr. Meena Iyer",
                    notes: "Patient experiences headaches during stress. Advised relaxation techniques. Provided rescue medication.",
                    reportImage: ""
                },
                {
                    id: 7,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-03-12",
                    diagnosis: "Urinary Tract Infection",
                    prescription: "Nitrofurantoin 100mg twice daily for 7 days",
                    doctorName: "Dr. Ramesh Gupta",
                    notes: "Patient presented with burning micturition. Urine culture confirmed UTI. Treatment completed successfully.",
                    reportImage: ""
                },
                {
                    id: 8,
                    patientName: "Ritik Kumar",
                    patientId: "PAT004",
                    date: "2023-01-25",
                    diagnosis: "Seasonal Influenza",
                    prescription: "Oseltamivir 75mg twice daily for 5 days",
                    doctorName: "Dr. Anil Sharma",
                    notes: "Patient had high fever and body aches. Tested positive for influenza. Antiviral treatment initiated.",
                    reportImage: ""
                }
            ];
        } else {
            // Generic sample data for any other patient
            patientSpecificRecords = [
                {
                    id: 1,
                    patientName: patientName,
                    patientId: patientId,
                    date: "2023-12-01",
                    diagnosis: "Routine Health Checkup",
                    prescription: "Multivitamin supplement daily",
                    doctorName: "Dr. Sarah Johnson",
                    notes: "Patient is in good health. Normal vital signs. Advised to continue regular exercise and healthy diet.",
                    reportImage: ""
                },
                {
                    id: 2,
                    patientName: patientName,
                    patientId: patientId,
                    date: "2023-10-15",
                    diagnosis: "Common Cold",
                    prescription: "Paracetamol 500mg as needed, 3 times daily for 5 days",
                    doctorName: "Dr. Michael Chen",
                    notes: "Rest and plenty of fluids recommended. Patient showed improvement in 3 days.",
                    reportImage: ""
                },
                {
                    id: 3,
                    patientName: patientName,
                    patientId: patientId,
                    date: "2023-08-22",
                    diagnosis: "Seasonal Allergies",
                    prescription: "Cetirizine 10mg daily for 2 weeks",
                    doctorName: "Dr. Emily Rodriguez",
                    notes: "Patient experiencing sneezing and itchy eyes due to pollen. Prescribed antihistamine.",
                    reportImage: ""
                }
            ];
        }
    }

    displayMedicalRecords(patientSpecificRecords);
}

// Load patient-specific appointments
function loadPatientAppointments(patientName) {
    // This function is kept for backward compatibility but appointments are now loaded
    // directly from the appointments page. In a real application, this would fetch
    // from a server or localStorage.
    
    // Check if this is for John Doe and provide appropriate sample data
    let sampleAppointments = [];
    
    if (patientName === "John Doe") {
        sampleAppointments = [
            {
                id: 1,
                patientName: "John Doe",
                doctor: "Dr. Sarah Johnson (General Practitioner)",
                dateTime: "2023-12-20T10:00",
                status: "Confirmed"
            },
            {
                id: 2,
                patientName: "John Doe",
                doctor: "Dr. Michael Chen (Allergist)",
                dateTime: "2023-12-25T14:30",
                status: "Pending"
            },
            {
                id: 3,
                patientName: "John Doe",
                doctor: "Dr. Emily Rodriguez (Sports Medicine)",
                dateTime: "2024-01-05T11:00",
                status: "Confirmed"
            }
        ];
    } else if (patientName === "Ritik Kumar") {
        // Original Ritik Kumar data
        sampleAppointments = [
            {
                id: 1,
                patientName: "Ritik Kumar",
                doctor: "Dr. Ramesh Gupta (Cardiology)",
                dateTime: "2023-12-20T10:00",
                status: "Confirmed"
            },
            {
                id: 2,
                patientName: "Ritik Kumar",
                doctor: "Dr. Sunita Rao (Neurology)",
                dateTime: "2023-12-25T14:30",
                status: "Pending"
            },
            {
                id: 3,
                patientName: "Ritik Kumar",
                doctor: "Dr. Neha Reddy (General Medicine)",
                dateTime: "2024-01-05T11:00",
                status: "Confirmed"
            },
            {
                id: 4,
                patientName: "Ritik Kumar",
                doctor: "Dr. Vikas Jain (Pulmonology)",
                dateTime: "2024-01-15T16:00",
                status: "Pending"
            },
            {
                id: 5,
                patientName: "Ritik Kumar",
                doctor: "Dr. Priya Sharma (Cardiology)",
                dateTime: "2023-11-10T09:30",
                status: "Completed"
            },
            {
                id: 6,
                patientName: "Ritik Kumar",
                doctor: "Dr. Anil Sharma (Orthopedics)",
                dateTime: "2023-10-18T15:00",
                status: "Completed"
            },
            {
                id: 7,
                patientName: "Ritik Kumar",
                doctor: "Dr. Meena Iyer (Dermatology)",
                dateTime: "2023-09-22T11:30",
                status: "Completed"
            },
            {
                id: 8,
                patientName: "Ritik Kumar",
                doctor: "Dr. Vijay Kumar (Pediatrics)",
                dateTime: "2023-08-05T10:00",
                status: "Completed"
            },
            {
                id: 9,
                patientName: "Ritik Kumar",
                doctor: "Dr. Sunita Rao (Neurology)",
                dateTime: "2023-07-12T14:00",
                status: "Completed"
            }
        ];
    } else {
        // Generic sample data for any other patient
        sampleAppointments = [
            {
                id: 1,
                patientName: patientName,
                doctor: "Dr. Sarah Johnson (General Practitioner)",
                dateTime: "2023-12-20T10:00",
                status: "Confirmed"
            },
            {
                id: 2,
                patientName: patientName,
                doctor: "Dr. Michael Chen (Allergist)",
                dateTime: "2023-12-25T14:30",
                status: "Pending"
            },
            {
                id: 3,
                patientName: patientName,
                doctor: "Dr. Emily Rodriguez (Sports Medicine)",
                dateTime: "2024-01-05T11:00",
                status: "Confirmed"
            }
        ];
    }

    displayAppointments(sampleAppointments);
}

// Display medical records
function displayMedicalRecords(records) {
    const recordsList = document.getElementById('medicalRecordsList');
    if (records.length === 0) {
        recordsList.innerHTML = '<p>No medical records found.</p>';
        return;
    }

    let recordsHTML = '';
    records.forEach(record => {
        const recordDate = new Date(record.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        recordsHTML += `
            <div class="record-item">
                <div class="record-header">
                    <span class="record-title">${record.diagnosis}</span>
                    <span class="record-date">${recordDate}</span>
                </div>
                <div class="record-details">
                    <p><strong>Doctor:</strong> ${record.doctorName}</p>
                    <p><strong>Prescription:</strong> ${record.prescription}</p>
                    <p><strong>Notes:</strong> ${record.notes}</p>
                </div>
            </div>
        `;
    });

    recordsList.innerHTML = recordsHTML;
}

// Display appointments
function displayAppointments(appointments) {
    const appointmentsList = document.getElementById('appointmentsList');
    if (appointments.length === 0) {
        appointmentsList.innerHTML = '<p>No appointments found.</p>';
        return;
    }

    let appointmentsHTML = '';
    appointments.forEach(appointment => {
        const appointmentDate = new Date(appointment.dateTime);
        const formattedDate = appointmentDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        const formattedTime = appointmentDate.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });

        appointmentsHTML += `
            <div class="record-item">
                <div class="record-header">
                    <span class="record-title">${appointment.doctor}</span>
                    <span class="record-date">${formattedDate} at ${formattedTime}</span>
                </div>
                <div class="record-details">
                    <p><strong>Status:</strong> <span class="status ${appointment.status.toLowerCase()}">${appointment.status}</span></p>
                </div>
            </div>
        `;
    });

    appointmentsList.innerHTML = appointmentsHTML;
}