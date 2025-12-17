// Medical Records Management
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
    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        window.location.href = 'login.html';
        return;
    }

    // Check if user has permission to edit/delete records
    function canEditRecords() {
        return loggedInUser.role === 'doctor' || loggedInUser.role === 'admin';
    }

    // Load records from localStorage or initialize with sample data
    let records = JSON.parse(localStorage.getItem('patientRecords')) || [];
    
    // If no records in localStorage, initialize with sample data
    if (records.length === 0) {
        records = [
            {
                id: 1,
                patientName: "Rajesh Kumar",
                patientId: "PAT001",
                date: "2023-12-01",
                diagnosis: "Hypertension",
                prescription: "Telmisartan 40mg daily",
                doctorName: "Dr. Priya Sharma",
                notes: "Patient advised to reduce salt intake and monitor BP regularly",
                reportImage: ""
            },
            {
                id: 2,
                patientName: "Sunita Patel",
                patientId: "PAT002",
                date: "2023-12-05",
                diagnosis: "Type 2 Diabetes",
                prescription: "Metformin 500mg twice daily",
                doctorName: "Dr. Amit Verma",
                notes: "HbA1c to be checked after 3 months. Diet control emphasized.",
                reportImage: ""
            },
            {
                id: 3,
                patientName: "Vikram Singh",
                patientId: "PAT003",
                date: "2023-12-10",
                diagnosis: "Acute Bronchitis",
                prescription: "Azithromycin 500mg once daily for 5 days",
                doctorName: "Dr. Neha Reddy",
                notes: "Chest X-ray showed no consolidation. Patient advised steam inhalation.",
                reportImage: ""
            },
            {
                id: 4,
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
                id: 5,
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
                id: 6,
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
                id: 7,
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
                id: 8,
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
                id: 9,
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
                id: 10,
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
                id: 11,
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
    }

    // DOM Elements
    const recordsTableBody = document.getElementById('recordsTableBody');
    const recordModal = document.getElementById('recordModal');
    const recordForm = document.getElementById('recordForm');
    const addRecordBtn = document.getElementById('addRecordBtn');
    const closeModal = document.querySelector('.modal .close');
    const reportImageInput = document.getElementById('reportImage');
    const imagePreview = document.getElementById('imagePreview');

    // Handle image preview
    reportImageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                imagePreview.innerHTML = `<img src="${event.target.result}" alt="Report Preview">`;
            };
            reader.readAsDataURL(file);
        } else {
            imagePreview.innerHTML = '';
        }
    });

    // Patient lookup functionality
    const lookupPatientBtn = document.getElementById('lookupPatientBtn');
    if (lookupPatientBtn) {
        lookupPatientBtn.addEventListener('click', function() {
            const patientId = document.getElementById('patientId').value.trim();
            if (!patientId) {
                showNotification('Please enter a patient ID', 'warning');
                return;
            }
            
            // In a real application, this would query a patient database
            // For demo purposes, we'll simulate finding patient data
            
            // Get all users to find the patient
            const users = JSON.parse(localStorage.getItem('users')) || {};
            let foundPatient = null;
            
            // Look for a user with matching patient ID
            for (const username in users) {
                const user = users[username];
                if (user.role === 'patient' && user.uniqueId === patientId) {
                    foundPatient = user;
                    break;
                }
            }
            
            if (foundPatient) {
                document.getElementById('patientName').value = `${foundPatient.firstName} ${foundPatient.lastName}`;
                showNotification(`Patient found: ${foundPatient.firstName} ${foundPatient.lastName}`, 'success');
            } else {
                // For demo purposes, let's create a simulated patient name from the ID
                const simulatedName = patientId.replace('PAT-', 'Patient ');
                document.getElementById('patientName').value = simulatedName;
                showNotification(`Patient ID verified`, 'info');
            }
        });
    }

    // Display records in table
    function displayRecords(recordsToShow) {
        recordsTableBody.innerHTML = '';
        
        recordsToShow.forEach(record => {
            const row = document.createElement('tr');
            
            // Determine if edit/delete buttons should be shown
            const canEdit = canEditRecords();
            const editButton = canEdit ? `<button class="btn btn-secondary edit-btn" data-id="${record.id}">Edit</button>` : '';
            const deleteButton = canEdit ? `<button class="btn btn-secondary delete-btn" data-id="${record.id}">Delete</button>` : '';
            
            row.innerHTML = `
                <td>${record.patientName}</td>
                <td>${record.patientId}</td>
                <td>${record.date}</td>
                <td>${record.diagnosis}</td>
                <td>${record.doctorName}</td>
                <td>
                    <button class="btn btn-secondary view-btn" data-id="${record.id}">View</button>
                    ${editButton}
                    ${deleteButton}
                </td>
            `;
            recordsTableBody.appendChild(row);
        });

        // Add event listeners to action buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                viewRecord(id);
            });
        });

        // Only add event listeners for edit/delete buttons if user has permission
        if (canEditRecords()) {
            document.querySelectorAll('.edit-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    editRecord(id);
                });
            });

            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    deleteRecord(id);
                });
            });
        }
    }

    // View record details
    function viewRecord(id) {
        const record = records.find(r => r.id === id);
        if (record) {
            recordModal.style.display = 'block';
            document.getElementById('modalTitle').textContent = 'View Medical Record';
            
            // Populate form fields
            document.getElementById('recordId').value = record.id;
            document.getElementById('patientName').value = record.patientName;
            document.getElementById('patientId').value = record.patientId;
            document.getElementById('date').value = record.date;
            document.getElementById('diagnosis').value = record.diagnosis;
            document.getElementById('prescription').value = record.prescription;
            document.getElementById('doctorName').value = record.doctorName;
            document.getElementById('notes').value = record.notes;
            
            // Hide save button for view mode
            recordForm.querySelector('button[type="submit"]').style.display = 'none';
            
            // Disable form fields
            const inputs = recordForm.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if (input.id !== 'reportImage') {
                    input.disabled = true;
                }
            });
            
            // If user is a patient, ensure patient name and ID fields are disabled
            if (loggedInUser.role === 'patient') {
                document.getElementById('patientName').disabled = true;
                document.getElementById('patientId').disabled = true;
            }
            
            // Show image if exists
            if (record.reportImage) {
                imagePreview.innerHTML = `<img src="${record.reportImage}" alt="Report Image">`;
            } else {
                imagePreview.innerHTML = '<p>No report image attached</p>';
            }
        }
    }

    // Edit record
    function editRecord(id) {
        // Check if user has permission to edit records
        if (!canEditRecords()) {
            showNotification('You do not have permission to edit records.', 'error');
            return;
        }
        
        const record = records.find(r => r.id === id);
        if (record) {
            recordModal.style.display = 'block';
            document.getElementById('modalTitle').textContent = 'Edit Medical Record';
            
            // Populate form fields
            document.getElementById('recordId').value = record.id;
            document.getElementById('patientName').value = record.patientName;
            document.getElementById('patientId').value = record.patientId;
            document.getElementById('date').value = record.date;
            document.getElementById('diagnosis').value = record.diagnosis;
            document.getElementById('prescription').value = record.prescription;
            document.getElementById('doctorName').value = record.doctorName;
            document.getElementById('notes').value = record.notes;
            
            // If user is a patient, disable patient name and ID fields
            if (loggedInUser.role === 'patient') {
                document.getElementById('patientName').disabled = true;
                document.getElementById('patientId').disabled = true;
            } else {
                document.getElementById('patientName').disabled = false;
                document.getElementById('patientId').disabled = false;
            }
            
            // Show save button
            recordForm.querySelector('button[type="submit"]').style.display = 'block';
            
            // Enable form fields
            const inputs = recordForm.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                // Don't enable patient name and ID fields if they should be disabled for patients
                if ((input.id !== 'patientName' && input.id !== 'patientId') || 
                    (!document.getElementById('patientName').disabled && !document.getElementById('patientId').disabled)) {
                    input.disabled = false;
                }
            });
            
            // Show image if exists
            if (record.reportImage) {
                imagePreview.innerHTML = `<img src="${record.reportImage}" alt="Report Image">`;
            } else {
                imagePreview.innerHTML = '';
            }
        }
    }

    // Delete record
    function deleteRecord(id) {
        // Check if user has permission to delete records
        if (!canEditRecords()) {
            showNotification('You do not have permission to delete records.', 'error');
            return;
        }
        
        if (confirm('Are you sure you want to delete this record?')) {
            records = records.filter(record => record.id !== id);
            // Save records to localStorage
            localStorage.setItem('patientRecords', JSON.stringify(records));
            displayRecords(records);
            showNotification('Record deleted successfully!', 'success');
        }
    }

    // Add new record
    addRecordBtn.addEventListener('click', function() {
        // Check if user has permission to add records
        if (!canEditRecords()) {
            showNotification('You do not have permission to add records.', 'error');
            return;
        }
        
        recordModal.style.display = 'block';
        document.getElementById('modalTitle').textContent = 'Add Medical Record';
        
        // Clear form fields except patient ID
        recordForm.reset();
        document.getElementById('recordId').value = '';
        // Don't clear patientId if it's already filled
        const patientIdValue = document.getElementById('patientId').value;
        imagePreview.innerHTML = '';
        
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
        
        // Automatically set doctor name if user is a doctor or admin
        if (loggedInUser.role === 'doctor' || loggedInUser.role === 'admin') {
            document.getElementById('doctorName').value = loggedInUser.username;
            // Make doctor name field readonly for doctors
            document.getElementById('doctorName').readOnly = true;
        }
        
        // Show save button
        recordForm.querySelector('button[type="submit"]').style.display = 'block';
        
        // Enable form fields
        const inputs = recordForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.disabled = false;
        });
    });

    // Close modal
    closeModal.addEventListener('click', function() {
        recordModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Handle form submission
    recordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('recordId').value;
        const patientName = document.getElementById('patientName').value;
        const patientId = document.getElementById('patientId').value;
        const date = document.getElementById('date').value;
        const diagnosis = document.getElementById('diagnosis').value;
        const prescription = document.getElementById('prescription').value;
        const doctorName = document.getElementById('doctorName').value;
        const notes = document.getElementById('notes').value;
        const reportImage = imagePreview.querySelector('img') ? imagePreview.querySelector('img').src : '';
        
        if (patientName && patientId && date && diagnosis && doctorName) {
            // Validate that patient name and ID match for doctors/admins
            if ((loggedInUser.role === 'doctor' || loggedInUser.role === 'admin') && patientName && patientId) {
                // In a real app, this would check against a patient database
                // For demo, we'll just ensure both fields are filled
                console.log(`Doctor ${doctorName} is adding record for patient ${patientName} (${patientId})`);
            }
            
            if (id) {
                // Edit existing record
                const index = records.findIndex(record => record.id == id);
                if (index !== -1) {
                    records[index] = {
                        id: parseInt(id),
                        patientName,
                        patientId,
                        date,
                        diagnosis,
                        prescription,
                        doctorName,
                        notes,
                        reportImage
                    };
                }
            } else {
                // Add new record
                const newId = records.length > 0 ? Math.max(...records.map(r => r.id)) + 1 : 1;
                const newRecord = {
                    id: newId,
                    patientName,
                    patientId,
                    date,
                    diagnosis,
                    prescription,
                    doctorName,
                    notes,
                    reportImage
                };
                records.push(newRecord);
            }
            
            // Save records to localStorage
            localStorage.setItem('patientRecords', JSON.stringify(records));
            
            displayRecords(records);
            recordModal.style.display = 'none';
            showNotification('Record saved successfully!', 'success');
        } else {
            showNotification('Please fill in all required fields', 'warning');
        }
    });

    // Initial display
    // If user is a patient, show only their records
    if (loggedInUser.role === 'patient') {
        // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's records
        if (loggedInUser.username === 'ritik.kumar') {
            const patientRecords = records.filter(record => record.patientName === 'Ritik Kumar');
            displayRecords(patientRecords);
        } else {
            const patientRecords = records.filter(record => record.patientName === loggedInUser.username);
            displayRecords(patientRecords);
        }
    } else {
        displayRecords(records);
    }

    // Search functionality
    document.getElementById('searchRecords').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        let filteredRecords = records.filter(record => 
            record.patientName.toLowerCase().includes(searchTerm) ||
            record.patientId.toLowerCase().includes(searchTerm) ||
            record.doctorName.toLowerCase().includes(searchTerm) ||
            record.diagnosis.toLowerCase().includes(searchTerm)
        );
        
        // If user is a patient, show only their records even when searching
        if (loggedInUser.role === 'patient') {
            // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's records
            if (loggedInUser.username === 'ritik.kumar') {
                filteredRecords = filteredRecords.filter(record => record.patientName === 'Ritik Kumar');
            } else {
                filteredRecords = filteredRecords.filter(record => record.patientName === loggedInUser.username);
            }
        }
        
        displayRecords(filteredRecords);
    });

    // Filter functionality
    document.getElementById('filterBy').addEventListener('change', function(e) {
        const filterValue = e.target.value;
        const searchTerm = document.getElementById('searchRecords').value.toLowerCase();
        
        let filteredRecords = records;
        if (searchTerm) {
            filteredRecords = records.filter(record => {
                switch(filterValue) {
                    case 'patient':
                        return record.patientName.toLowerCase().includes(searchTerm);
                    case 'patientId':
                        return record.patientId.toLowerCase().includes(searchTerm);
                    case 'doctor':
                        return record.doctorName.toLowerCase().includes(searchTerm);
                    case 'diagnosis':
                        return record.diagnosis.toLowerCase().includes(searchTerm);
                    default:
                        return record.patientName.toLowerCase().includes(searchTerm) ||
                               record.patientId.toLowerCase().includes(searchTerm) ||
                               record.doctorName.toLowerCase().includes(searchTerm) ||
                               record.diagnosis.toLowerCase().includes(searchTerm);
                }
            });
        }
        
        // If user is a patient, show only their records even when filtering
        if (loggedInUser.role === 'patient') {
            // For demo purposes, if the logged in user is ritik.kumar, show Ritik Kumar's records
            if (loggedInUser.username === 'ritik.kumar') {
                filteredRecords = filteredRecords.filter(record => record.patientName === 'Ritik Kumar');
            } else {
                filteredRecords = filteredRecords.filter(record => record.patientName === loggedInUser.username);
            }
        }
        
        displayRecords(filteredRecords);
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