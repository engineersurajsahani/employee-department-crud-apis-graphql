const {gql}=require('apollo-server-express');

const typeDefs=gql`

type Department{
    _id:ID
    name:String
    description:String
}

type Employee{
    _id:ID
    name:String
    email:String
    role:String
    salary:Float
    departmentId:ID
}

input departmentInput{
    name:String
    description:String
}

input employeeInput{
    name:String
    email:String
    role:String
    salary:Float
    departmentId:ID
}

input departmentUpdate{
    _id:ID
    name:String
    description:String
}

input employeeUpdate{
    name:String
    email:String
    role:String
    salary:Float
    departmentId:ID
}

type Query{
    getDepartments:[Department]
    getDepartment(id:ID):Department

    getEmployees:[Employee]
    getEmployee(id:ID):Employee
}

type Mutation{
    createDepartment(data:departmentInput):Department
    updateDepartment(id:ID,data:departmentUpdate):Department
    deleteDepartment(id:ID):Department

    createEmployee(data:employeeInput):Employee
    updateEmployee(id:ID,data:employeeUpdate):Employee
    deleteEmployee(id:ID):Employee
}
`;

module.exports=typeDefs;