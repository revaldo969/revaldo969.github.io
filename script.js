document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const nameInput = document.getElementById('nameInput');
    const nameOptions = document.querySelectorAll('.name-option');
    
    // Map normalized lowercase names to actual filenames
    const nameMap = {
        'muhammad-revaldo-arifudin': 'Muhammad-Revaldo-Arifudin',
        'muhammad-fadhilatul-muharram': 'Muhammad-Fadhilatul-Muharram',
        'pengguna-3': 'Pengguna-3',
        'pengguna-4': 'Pengguna-4',
        'pengguna-5': 'Pengguna-5'
    };

    // Handle form submission
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let name = nameInput.value.trim().toLowerCase();
        // Normalize input by replacing spaces with hyphens
        name = name.replace(/\s+/g, '-');
        if (nameMap.hasOwnProperty(name)) {
            navigateToCV(nameMap[name]);
        } else {
            alert('Nama tidak valid. Silakan pilih dari daftar yang tersedia.');
        }
    });
    
    // Handle click on name options
    nameOptions.forEach(option => {
        option.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            nameInput.value = name.replace(/-/g, ' ');
            navigateToCV(name);
        });
    });
    
    // Function to navigate to CV page
    function navigateToCV(name) {
        window.location.href = `${name}.html`;
    }
});
