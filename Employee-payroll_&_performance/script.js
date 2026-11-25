const employees = [
    { id: 1, name: "Ali", department: "IT", salary: 80000, performance: 85 },
    { id: 2, name: "Sara", department: "HR", salary: 65000, performance: 92 },
    { id: 3, name: "Ahmed", department: "IT", salary: 95000, performance: 78 },
    { id: 4, name: "Zara", department: "Sales", salary: 55000, performance: 95 },
    { id: 5, name: "Usman", department: "HR", salary: 70000, performance: 60 },
    { id: 6, name: "Ayesha", department: "Sales", salary: 60000, performance: 88 }
];

// FIND EMPLOYEE BY ID USING FIND METHOD 
const findEmployeeById = (employees, empId) =>{

    let empDetails = employees.find(function(employee){
        return employee.id === empId;
    })

    return empDetails;
}

const searchEmpById = findEmployeeById(employees, 3);
console.log(searchEmpById);


// FIND EMPLOYEE BY DEPARTMENT USING FILTER
const findEmpByDepartment = (employees, department) => {

    let filteredEmployees = employees.filter(function(emp){
        return emp.department === department;
    })

    return filteredEmployees;

}

const searchEmpByDepartment = findEmpByDepartment(employees, "IT");
console.log(searchEmpByDepartment);


// TOTAL COMPANY PAY ROLL USING REDUCE METHOD 
const getCompanyTotalPayroll = (employees) => {

    let totalPayroll = employees.reduce(function(totalAmount, employee){

        return totalAmount += employee.salary;

    }, 0)

    return totalPayroll;
}

const totalPayroll = getCompanyTotalPayroll(employees);
console.log("Total PayRoll:",totalPayroll);


