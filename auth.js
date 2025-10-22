// ==========================================
// AUTHENTICATION SYSTEM
// ==========================================

// Global state for authentication
const authState = {
    currentUser: null,
    isAuthenticated: false
};

// Demo user for testing
const demoUser = {
    id: 1,
    name: 'Usuario Demo',
    email: 'demo@pedidosexpress.com',
    password: 'Demo@123',
    createdAt: new Date().toISOString()
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Show notification
function showNotification(title, text, icon = 'success', timer = 3000) {
    Swal.fire({
        title,
        text,
        icon,
        timer,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
        background: '#ffffff',
        color: '#1f2937'
    });
}

// Show error message
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// Clear error message
function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Clear all errors
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.classList.remove('show');
    });
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        button.className = 'fas fa-eye';
    }
}

// ==========================================
// VALIDATION FUNCTIONS
// ==========================================

// Validate name (only letters, minimum 3 characters)
function validateName(name) {
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/;
    const trimmedName = name.trim();
    
    // Check if name contains only letters and spaces
    if (!nameRegex.test(trimmedName)) {
        return {
            isValid: false,
            message: 'El nombre solo puede contener letras y espacios'
        };
    }
    
    // Check minimum length
    if (trimmedName.length < 3) {
        return {
            isValid: false,
            message: 'El nombre debe tener al menos 3 caracteres'
        };
    }
    
    // Check if name has at least one letter (not just spaces)
    if (!/[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(trimmedName)) {
        return {
            isValid: false,
            message: 'El nombre debe contener al menos una letra'
        };
    }
    
    return {
        isValid: true,
        message: ''
    };
}

// Validate email format
function validateEmail(email) {
    const trimmedEmail = email.trim();
    
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
        return {
            isValid: false,
            message: 'Por favor ingresa un email válido (ejemplo: usuario@dominio.com)'
        };
    }
    
    // Check for common email patterns
    const domainRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!domainRegex.test(trimmedEmail)) {
        return {
            isValid: false,
            message: 'El formato del email no es válido'
        };
    }
    
    // Check email length
    if (trimmedEmail.length > 254) {
        return {
            isValid: false,
            message: 'El email es demasiado largo'
        };
    }
    
    return {
        isValid: true,
        message: ''
    };
}

// Validate password strength
function validatePassword(password) {
    const requirements = {
        length: password.length >= 8,
        lowercase: /[a-z]/.test(password),
        uppercase: /[A-Z]/.test(password),
        number: /\d/.test(password),
        symbol: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    };
    
    const validCount = Object.values(requirements).filter(Boolean).length;
    const isValid = validCount === 5;
    
    // Generate specific error messages
    let errorMessage = '';
    if (!requirements.length) {
        errorMessage = 'La contraseña debe tener al menos 8 caracteres';
    } else if (!requirements.lowercase) {
        errorMessage = 'La contraseña debe contener al menos una letra minúscula';
    } else if (!requirements.uppercase) {
        errorMessage = 'La contraseña debe contener al menos una letra mayúscula';
    } else if (!requirements.number) {
        errorMessage = 'La contraseña debe contener al menos un número';
    } else if (!requirements.symbol) {
        errorMessage = 'La contraseña debe contener al menos un símbolo (!@#$%^&*()_+-=[]{}|;:,.<>?)';
    }
    
    return {
        isValid,
        requirements,
        strength: validCount < 3 ? 'weak' : validCount < 5 ? 'medium' : 'strong',
        message: errorMessage
    };
}

// Update password requirements UI
function updatePasswordRequirements(password) {
    const validation = validatePassword(password);
    const requirements = validation.requirements;
    
    Object.keys(requirements).forEach(req => {
        const element = document.getElementById(`req-${req}`);
        if (element) {
            const icon = element.querySelector('i');
            if (requirements[req]) {
                element.classList.add('valid');
                icon.className = 'fas fa-check';
            } else {
                element.classList.remove('valid');
                icon.className = 'fas fa-times';
            }
        }
    });
    
    return validation.isValid;
}

// ==========================================
// FORM VALIDATION
// ==========================================

// Validate login form
function validateLoginForm(email, password) {
    let isValid = true;
    
    // Clear previous errors
    clearAllErrors();
    
    // Validate email
    if (!email.trim()) {
        showError('loginEmailError', 'El correo electrónico es obligatorio');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('loginEmailError', 'Ingresa un correo electrónico válido');
        isValid = false;
    }
    
    // Validate password
    if (!password.trim()) {
        showError('loginPasswordError', 'La contraseña es obligatoria');
        isValid = false;
    } else if (password.length < 6) {
        showError('loginPasswordError', 'La contraseña debe tener al menos 6 caracteres');
        isValid = false;
    }
    
    return isValid;
}

// Validate register form
function validateRegisterForm(name, email, password, confirmPassword) {
    let isValid = true;
    
    // Clear previous errors
    clearAllErrors();
    
    // Validate name
    if (!name.trim()) {
        showError('registerNameError', 'El nombre es obligatorio');
        isValid = false;
    } else if (!validateName(name)) {
        showError('registerNameError', 'El nombre debe contener solo letras y tener al menos 3 caracteres');
        isValid = false;
    }
    
    // Validate email
    if (!email.trim()) {
        showError('registerEmailError', 'El correo electrónico es obligatorio');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('registerEmailError', 'Ingresa un correo electrónico válido');
        isValid = false;
    }
    
    // Validate password
    if (!password.trim()) {
        showError('registerPasswordError', 'La contraseña es obligatoria');
        isValid = false;
    } else if (!updatePasswordRequirements(password)) {
        showError('registerPasswordError', 'La contraseña no cumple con todos los requisitos');
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword.trim()) {
        showError('confirmPasswordError', 'Confirma tu contraseña');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Las contraseñas no coinciden');
        isValid = false;
    }
    
    return isValid;
}

// ==========================================
// LOCAL STORAGE FUNCTIONS
// ==========================================

// Save user to localStorage
function saveUser(user) {
    localStorage.setItem('pedidos-express-user', JSON.stringify(user));
}

// Get user from localStorage
function getUser() {
    try {
        const user = localStorage.getItem('pedidos-express-user');
        return user ? JSON.parse(user) : null;
    } catch {
        return null;
    }
}

// Remove user from localStorage
function removeUser() {
    localStorage.removeItem('pedidos-express-user');
}

// Save users list (for registration)
function saveUsers(users) {
    localStorage.setItem('pedidos-express-users', JSON.stringify(users));
}

// Get users list
function getUsers() {
    try {
        const users = localStorage.getItem('pedidos-express-users');
        return users ? JSON.parse(users) : [demoUser];
    } catch {
        return [demoUser];
    }
}

// ==========================================
// AUTHENTICATION FUNCTIONS
// ==========================================

// Login user
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        authState.currentUser = user;
        authState.isAuthenticated = true;
        saveUser(user);
        return true;
    }
    
    return false;
}

// Register user
function registerUser(name, email, password) {
    const users = getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Ya existe una cuenta con este correo electrónico' };
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        password: password,
        createdAt: new Date().toISOString()
    };
    
    // Add to users list
    users.push(newUser);
    saveUsers(users);
    
    // Auto login
    authState.currentUser = newUser;
    authState.isAuthenticated = true;
    saveUser(newUser);
    
    return { success: true, user: newUser };
}

// Logout user
function logoutUser() {
    authState.currentUser = null;
    authState.isAuthenticated = false;
    removeUser();
}

// Check if user is authenticated
function isUserAuthenticated() {
    const user = getUser();
    if (user) {
        authState.currentUser = user;
        authState.isAuthenticated = true;
        return true;
    }
    return false;
}

// ==========================================
// FORM HANDLERS
// ==========================================

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!validateLoginForm(email, password)) {
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('.auth-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        if (loginUser(email, password)) {
            showNotification('¡Bienvenido!', 'Has iniciado sesión correctamente', 'success');
            
            // Redirect to main app
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('Error', 'Credenciales incorrectas', 'error');
            
            // Reset button state
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
            submitBtn.disabled = false;
        }
    }, 1000);
}

// Handle register form submission
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (!validateRegisterForm(name, email, password, confirmPassword)) {
        return;
    }
    
    // Show loading state
    const submitBtn = event.target.querySelector('.auth-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        const result = registerUser(name, email, password);
        
        if (result.success) {
            showNotification('¡Cuenta creada!', 'Te has registrado exitosamente', 'success');
            
            // Redirect to main app
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('Error', result.message, 'error');
            
            // Reset button state
            btnText.classList.remove('hidden');
            btnLoading.classList.add('hidden');
            submitBtn.disabled = false;
        }
    }, 1000);
}

// ==========================================
// FORM TOGGLE
// ==========================================

// Switch between login and register forms
function switchForm(formType) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    // Clear all errors and form data
    clearAllErrors();
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
    
    if (formType === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
    } else {
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
    }
}

// ==========================================
// REAL-TIME VALIDATION
// ==========================================

// Setup real-time validation for register form
function setupRealTimeValidation() {
    const registerPassword = document.getElementById('registerPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (registerPassword) {
        registerPassword.addEventListener('input', (e) => {
            updatePasswordRequirements(e.target.value);
        });
    }
    
    if (confirmPassword) {
        confirmPassword.addEventListener('input', (e) => {
            const password = document.getElementById('registerPassword').value;
            if (e.target.value && password !== e.target.value) {
                showError('confirmPasswordError', 'Las contraseñas no coinciden');
            } else {
                clearError('confirmPasswordError');
            }
        });
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

function initializeAuth() {
    // Check if user is already authenticated
    if (isUserAuthenticated()) {
        // Redirect to main app if already logged in
        window.location.href = 'index.html';
        return;
    }
    
    // Setup event listeners
    setupEventListeners();
    setupRealTimeValidation();
    
    // Initialize demo user if no users exist
    const users = getUsers();
    if (users.length === 0) {
        saveUsers([demoUser]);
    }
}

function setupEventListeners() {
    // Form toggle buttons
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    if (loginTab) {
        loginTab.addEventListener('click', () => switchForm('login'));
    }
    
    if (registerTab) {
        registerTab.addEventListener('click', () => switchForm('register'));
    }
    
    // Form submissions
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Forgot password link
    const forgotPassword = document.querySelector('.forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', (e) => {
            e.preventDefault();
            Swal.fire({
                title: 'Recuperar Contraseña',
                text: 'Para recuperar tu contraseña, contacta al soporte técnico.',
                icon: 'info',
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#3b82f6'
            });
        });
    }
    
    // Terms and conditions link
    const termsLink = document.querySelector('.terms-link');
    if (termsLink) {
        termsLink.addEventListener('click', (e) => {
            e.preventDefault();
            Swal.fire({
                title: 'Términos y Condiciones',
                html: `
                    <div style="text-align: left; max-height: 400px; overflow-y: auto;">
                        <h4>1. Aceptación de Términos</h4>
                        <p>Al usar Pedidos Express, aceptas estos términos y condiciones.</p>
                        
                        <h4>2. Uso del Servicio</h4>
                        <p>El servicio está destinado para la compra de productos para el hogar.</p>
                        
                        <h4>3. Privacidad</h4>
                        <p>Respetamos tu privacidad y protegemos tus datos personales.</p>
                        
                        <h4>4. Responsabilidades</h4>
                        <p>Eres responsable de mantener la confidencialidad de tu cuenta.</p>
                    </div>
                `,
                confirmButtonText: 'Aceptar',
                confirmButtonColor: '#3b82f6'
            });
        });
    }
}

// Start the authentication system when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeAuth);
