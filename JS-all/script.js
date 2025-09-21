const passwordInput = document.getElementById('password');

// Email Validasi
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// hilangkan error saat input
document.getElementById('email')?.addEventListener('input', function() {
    this.classList.remove('error');
    document.getElementById('emailError')?.classList.remove('show');
});

document.getElementById('password')?.addEventListener('input', function() {
    this.classList.remove('error');
    document.getElementById('passwordError')?.classList.remove('show');
});

// pengisian data login
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const message = document.getElementById('loginMessage');
    const loginBtn = document.getElementById('loginBtn');
    const btnText = document.getElementById('btnText');
    
    // validasi input awal
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    if (!isValidEmail(email) || !password) {
        message.className = 'message error';
        message.textContent = 'Email atau password tidak valid!';
        this.classList.add('shake');
        setTimeout(() => this.classList.remove('shake'), 500);
        return;
    }
    
    // tampilkan loading yang sedang memproses data
    if (loginBtn && btnText) {
        loginBtn.disabled = true;
        btnText.innerHTML = '<span class="loading"></span> Memproses...';
    }
    
    // Login process 
    setTimeout(() => {
        if (email === 'test@mail.com' && password === '12345678') {
            message.className = 'message success';
            message.textContent = '✓ Login berhasil!';
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('userEmail', email);
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            message.className = 'message error';
            message.textContent = '✕ Email atau password salah!';
            if (loginBtn && btnText) {
                loginBtn.disabled = false;
                btnText.textContent = 'Login';
            }
            this.classList.add('shake');
            setTimeout(() => this.classList.remove('shake'), 500);
        }
    }, 1500);
});

// Validasi  tambahan 
function isValidName(name) {
    return /^[a-zA-Z\s]{3,32}$/.test(name);
}

function isValidPhone(phone) {
    return /^08[0-9]{8,14}$/.test(phone);
}

function checkPasswordStrength(password) {
    if (password.length < 8) return 'weak';
    if (password.length >= 8 && password.length < 12) return 'medium';
    return 'strong';
}

// Real-time Input Validation
['name', 'email', 'phone', 'password', 'confirmPassword'].forEach(field => {
    document.getElementById(field)?.addEventListener('input', function() {
        validateField(this);
    });
});

function validateField(input) {
    const value = input.value.trim();
    const errorDiv = document.getElementById(`${input.id}Error`);
    const successDiv = document.getElementById(`${input.id}Success`);
    
    input.classList.remove('error', 'success');
    errorDiv?.classList.remove('show');
    successDiv?.classList.remove('show');
    
    if (!value) return;

    let isValid = true;
    let errorMessage = '';

    switch(input.id) {
        case 'name':
            isValid = isValidName(value);
            errorMessage = 'Nama harus 3-32 karakter, hanya huruf dan spasi';
            break;
        case 'email':
            isValid = isValidEmail(value);
            errorMessage = 'Format email tidak valid';
            break;
        case 'phone':
            input.value = value.replace(/[^0-9]/g, '');
            isValid = isValidPhone(value);
            errorMessage = 'Nomor HP harus diawali 08 dan 10-16 digit';
            break;
        case 'password':
            isValid = value.length >= 8;
            errorMessage = 'Password minimal 8 karakter';
            break;
        case 'confirmPassword':
            const password = document.getElementById('password').value;
            isValid = value === password;
            errorMessage = 'Konfirmasi password tidak cocok';
            break;
    }

    if (!isValid) {
        input.classList.add('error');
        if (errorDiv) {
            errorDiv.textContent = errorMessage;
            errorDiv.classList.add('show');
        }
    } else {
        input.classList.add('success');
        successDiv?.classList.add('show');
    }
}

// SignUp start
document.getElementById('signupForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name')?.value.trim(),
        email: document.getElementById('email')?.value.trim(),
        phone: document.getElementById('phone')?.value.trim(),
        password: document.getElementById('password')?.value,
        confirmPassword: document.getElementById('confirmPassword')?.value
    };

    const message = document.getElementById('signupMessage');
    
    // Validate all fields
    const errors = validateFormData(formData);
    
    if (errors.length > 0) {
        message.className = 'message error';
        message.textContent = errors[0];
        this.classList.add('shake');
        setTimeout(() => this.classList.remove('shake'), 500);
        return;
    }

    // kasih signal success dan balik ke halaman login
    message.className = 'message success';
    message.textContent = '✓ Pendaftaran berhasil! Mengalihkan ke halaman login...';
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
});

function validateFormData(data) {
    const errors = [];
    
    if (!data.name || !isValidName(data.name)) {
        errors.push('Nama harus 3-32 karakter dan hanya berisi huruf');
    }
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Format email tidak valid');
    }
    if (!data.phone || !isValidPhone(data.phone)) {
        errors.push('Nomor HP harus diawali 08 dan 10-16 digit');
    }
    if (!data.password || data.password.length < 8) {
        errors.push('Password minimal 8 karakter');
    }
    if (!data.confirmPassword || data.password !== data.confirmPassword) {
        errors.push('Konfirmasi password tidak cocok');
    }
    
    return errors;
}

// Pembelian Kendaraan start
function calculatePremium(price, year) {
    const currentYear = new Date().getFullYear();
    const age = currentYear - year;
    let rate;

    if (age <= 3) {
        rate = 0.025; 
    } else if (age <= 5) {
        rate = price < 200000000 ? 0.04 : 0.03; 
    } else {
        rate = 0.05; 
    }

    return price * rate;
}

function updatePremium() {
    const price = Number(document.getElementById('carPrice')?.value);
    const year = Number(document.getElementById('carYear')?.value);
    
    if (price && year) {
        const premium = calculatePremium(price, year);
        const premiumDisplay = document.getElementById('premiumAmount');
        if (premiumDisplay) {
            premiumDisplay.textContent = 'Rp ' + premium.toLocaleString('id-ID');
        }
    }
}

document.getElementById('carInsuranceForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const price = Number(document.getElementById('carPrice')?.value);
    const year = Number(document.getElementById('carYear')?.value);
    const premium = calculatePremium(price, year);

    const insuranceData = {
        premium: premium,
        carDetails: {
            brand: document.getElementById('carBrand')?.value,
            type: document.getElementById('carType')?.value,
            year: year,
            price: price
        }
    };

    sessionStorage.setItem('insuranceData', JSON.stringify(insuranceData));
    window.location.href = 'checkout.html';
});

['carPrice', 'carYear'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', updatePremium);
});
// pembelian end

// asuransi kesehatan start
const BASE_PREMIUM = 2000000; // premi dasar

function calculateAgeFactor(birthDate) {
    const age = new Date().getFullYear() - new Date(birthDate).getFullYear();
    if (age <= 20) return 0.1;
    if (age <= 35) return 0.2;
    if (age <= 50) return 0.25;
    return 0.4;
}

// hitung premi kesehatan
function calculateHealthPremium() {
    const birthDate = document.getElementById('birthDate')?.value;
    const smoking = document.querySelector('input[name="smoking"]:checked')?.value || 0;
    const hypertension = document.querySelector('input[name="hypertension"]:checked')?.value || 0;
    const diabetes = document.querySelector('input[name="diabetes"]:checked')?.value || 0;

    if (!birthDate) return BASE_PREMIUM;

    const m = calculateAgeFactor(birthDate);
    const premium = BASE_PREMIUM + 
                  (m * BASE_PREMIUM) + 
                  (smoking * 0.5 * BASE_PREMIUM) + 
                  (hypertension * 0.4 * BASE_PREMIUM) + 
                  (diabetes * 0.5 * BASE_PREMIUM);

    return premium;
}

// update premi saat input berubah
['birthDate', 'smoking', 'hypertension', 'diabetes'].forEach(field => {
    const elements = field === 'birthDate' ? 
        [document.getElementById(field)] : 
        document.getElementsByName(field);
    
    elements.forEach(element => {
        element?.addEventListener('change', () => {
            const premium = calculateHealthPremium();
            document.getElementById('premiumAmount')?.textContent = 
                'Rp ' + premium.toLocaleString('id-ID');
        });
    });
});

document.getElementById('healthInsuranceForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('fullName')?.value,
        birthDate: document.getElementById('birthDate')?.value,
        occupation: document.getElementById('occupation')?.value,
        premium: calculateHealthPremium()
    };

    sessionStorage.setItem('insuranceData', JSON.stringify(formData));
    window.location.href = 'checkout.html';
});

function calculateLifeRate(birthDate) {
    const age = new Date().getFullYear() - new Date(birthDate).getFullYear();
    if (age <= 30) return 0.002;   
    if (age <= 50) return 0.004;     
    return 0.01;                      
}

function calculateLifePremium() {
    const birthDate = document.getElementById('birthDate')?.value;
    const coverage = Number(document.getElementById('coverage')?.value);
    
    if (!birthDate || !coverage) return 0;
    
    const rate = calculateLifeRate(birthDate);
    return coverage * rate;
}

['birthDate', 'coverage'].forEach(field => {
    document.getElementById(field)?.addEventListener('change', () => {
        const premium = calculateLifePremium();
        document.getElementById('premiumAmount').textContent = 
            'Rp ' + premium.toLocaleString('id-ID');
    });
});

document.getElementById('lifeInsuranceForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('fullName')?.value,
        birthDate: document.getElementById('birthDate')?.value,
        coverage: Number(document.getElementById('coverage')?.value),
        premium: calculateLifePremium()
    };

    savePurchaseHistory(formData, 'Jiwa');
    sessionStorage.setItem('insuranceData', JSON.stringify(formData));
    window.location.href = '../checkout-history/checkout.html';
});
//  asuransi kesehatan end

function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Asuransi jiwa start
function calculateLifePremium(coverage, age) {
    let premiumRate;

    if (age <= 30) {
        premiumRate = 0.002; 
    } else if (age <= 50) {
        premiumRate = 0.004; 
    } else {
        premiumRate = 0.01; 
    }

    return (coverage * premiumRate) / 12; 
}

function initLifeInsurance() {
    const lifeInsuranceForm = document.getElementById('lifeInsuranceForm');
    if (lifeInsuranceForm) {
        const calculateLifePremiumDisplay = () => {
            const coverage = parseInt(document.getElementById('coverage').value) || 0;
            const birthDate = new Date(document.getElementById('birthDate').value);
            const age = new Date().getFullYear() - birthDate.getFullYear();
            
            if (coverage && !isNaN(age)) {
                const premium = calculateLifePremium(coverage, age);
                document.getElementById('premiumAmount').textContent = formatRupiah(premium);
            }
        };

        ['coverage', 'birthDate'].forEach(id => {
            document.getElementById(id)?.addEventListener('change', calculateLifePremiumDisplay);
        });
    }
}
// asuransi jiwa end

// Asuransi kendaraan start
function calculateVehiclePremium(vehiclePrice, manufacturingYear) {
    const currentYear = new Date().getFullYear();
    const vehicleAge = currentYear - manufacturingYear;
    let premiumRate;

    if (vehicleAge <= 3) {
        premiumRate = 0.025;
    } else if (vehicleAge <= 5) {
        if (vehiclePrice < 200000000) {
            premiumRate = 0.04;
        } else {
            premiumRate = 0.03;
        }
    } else {
        premiumRate = 0.05;
    }

    return vehiclePrice * premiumRate;
}

function initVehicleInsurance() {
    const vehicleInsuranceForm = document.getElementById('vehicleInsuranceForm');
    if (vehicleInsuranceForm) {
        const calculateVehiclePremiumDisplay = () => {
            const price = parseInt(document.getElementById('vehiclePrice').value) || 0;
            const year = parseInt(document.getElementById('manufacturingYear').value);
            
            if (price && year) {
                const premium = calculateVehiclePremium(price, year);
                document.getElementById('premiumAmount').textContent = formatRupiah(premium);
            }
        };

        ['vehiclePrice', 'manufacturingYear'].forEach(id => {
            document.getElementById(id)?.addEventListener('change', calculateVehiclePremiumDisplay);
        });
    }
}


document.addEventListener('DOMContentLoaded', function() {
    initLifeInsurance();
    initVehicleInsurance();
});
// asuransi kendaraan end

// Checkout start
document.addEventListener('DOMContentLoaded', function() {
    // Get premium amount from URL parameters or localStorage
    const premium = localStorage.getItem('insurancePremium') || '0';
    document.getElementById('totalPayment').textContent = premium;

    const paymentForm = document.getElementById('paymentForm');
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate payment processing
        const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
        if (!selectedMethod) {
            alert('Silakan pilih metode pembayaran');
            return;
        }

        // Show loading state
        const submitButton = paymentForm.querySelector('button[type="submit"]');
        submitButton.textContent = 'Memproses...';
        submitButton.disabled = true;

        // Simulate payment processing delay
        setTimeout(() => {
            // Redirect to history page after successful payment
            window.location.href = 'purchase-history.html';
        }, 2000);
    });
});
// Checkout end

// History start
function savePurchaseHistory(insuranceData, type) {
    const purchase = `${type}|${new Date().toISOString()}|${formatRupiah(insuranceData.premium)}|Belum Lunas`;
    const history = localStorage.getItem('purchaseHistory') || '';
    localStorage.setItem('purchaseHistory', history ? `${history};${purchase}` : purchase);
}

// Update DOM with purchase history
document.addEventListener('DOMContentLoaded', function() {
    const historyTableBody = document.getElementById('purchaseHistory');
    if (historyTableBody) {
        const history = localStorage.getItem('purchaseHistory');
        
        if (!history) {
            historyTableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">Belum ada riwayat pembelian</td>
                </tr>`;
            return;
        }

        const purchases = history.split(';');
        purchases.forEach(purchase => {
            const [type, date, price, status] = purchase.split('|');
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>Asuransi ${type}</td>
                <td>Asuransi ${type}</td>
                <td>${new Date(date).toLocaleDateString('id-ID')}</td>
                <td>${price}</td>
                <td class="${status === 'Lunas' ? 'status-paid' : 'status-pending'}">${status}</td>
            `;
            historyTableBody.appendChild(row);
        });
    }
});

// Update payment status
document.getElementById('paymentForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!document.querySelector('input[name="paymentMethod"]:checked')) {
        alert('Silakan pilih metode pembayaran');
        return;
    }

    const history = localStorage.getItem('purchaseHistory');
    if (history) {
        const purchases = history.split(';');
        purchases[purchases.length - 1] = purchases[purchases.length - 1].replace('Belum Lunas', 'Lunas');
        localStorage.setItem('purchaseHistory', purchases.join(';'));
    }

    const submitButton = this.querySelector('button[type="submit"]');
    submitButton.textContent = 'Memproses...';
    submitButton.disabled = true;

    setTimeout(() => {
        window.location.href = 'history.html';
    }, 2000);
});
// History end