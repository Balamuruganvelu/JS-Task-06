function employeeProfile() {
    if (true) {
        var company = "Stackly";
        let designation = "MERN Developer";
        const salary = 50000;
    }

    console.log(company);      // Stackly ✅ var is function scoped
    console.log(designation);  // ❌ ReferenceError - let is block scoped
    console.log(salary);       // ❌ ReferenceError - const is block scoped
}

employeeProfile();