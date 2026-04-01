document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('zakatForm');
    const familyMembersInput = document.getElementById('familyMembers');
    const zakatTypeRadios = document.querySelectorAll('input[name="zakatType"]');
    const uangInput = document.getElementById('uangPerOrang');
    const resultDiv = document.getElementById('result');
    const totalLabel = document.getElementById('totalLabel');
    const perPersonSpan = document.getElementById('perPerson');
    const resetBtn = document.getElementById('resetBtn');

    // Toggle uang input based on radio selection
    zakatTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'uang') {
                uangInput.parentElement.style.display = 'block';
            } else {
                uangInput.parentElement.style.display = 'none';
                uangInput.value = '';
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const familyMembers = parseInt(familyMembersInput.value);
        const zakatType = document.querySelector('input[name="zakatType"]:checked').value;
        let totalZakat = 0;
        let perPersonValue = 0;
        let unit = '';

        if (familyMembers < 1) {
            alert('Jumlah anggota keluarga harus minimal 1');
            return;
        }

        if (zakatType === 'beras') {
            perPersonValue = 2.5; // kg
            totalZakat = familyMembers * 2.5;
            unit = 'kg';
        } else {
            const uangPerOrang = parseFloat(uangInput.value);
            if (!uangPerOrang || uangPerOrang <= 0) {
                alert('Masukkan nominal uang yang valid (Rp)');
                return;
            }
            perPersonValue = uangPerOrang;
            totalZakat = familyMembers * uangPerOrang;
            unit = 'Rp';
        }

        // Display result
        totalLabel.textContent = `${unit === 'kg' ? totalZakat.toFixed(1) : totalZakat.toLocaleString('id-ID')} ${unit}`;
        perPersonSpan.textContent = `${unit === 'kg' ? perPersonValue.toFixed(1) : perPersonValue.toLocaleString('id-ID')} ${unit} ${zakatType === 'beras' ? 'beras' : 'per orang'}`;

        resultDiv.classList.remove('hidden');
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    });

    // Reset button
    resetBtn.addEventListener('click', function() {
        form.reset();
        uangInput.parentElement.style.display = 'none';
        resultDiv.classList.add('hidden');
        familyMembersInput.focus();
    });

    // Real-time validation
    familyMembersInput.addEventListener('input', function() {
        if (this.value < 1) {
            this.setCustomValidity('Jumlah minimal 1 orang');
        } else {
            this.setCustomValidity('');
        }
    });

    uangInput.addEventListener('input', function() {
        if (this.value <= 0) {
            this.setCustomValidity('Nominal harus lebih dari 0');
        } else {
            this.setCustomValidity('');
        }
    });
});
