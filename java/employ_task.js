class employee{
name;
number;
id;
location;
role;
constructor(emp_name,emp_num,emp_id,emp_loc,emp_role){
    this.name=emp_name;
    this.number=emp_num;
    this.id=emp_id;
    this.location=emp_loc;
    this.role=emp_role;

}

get emp_details(){
    console.log("Employee name:" +this.name);
    console.log("Employee number:" +this.number);
    console.log("Employee id:" +this.id);
    console.log("Employee loc:" +this.location);
    console.log("Employee role:" +this.role);  
}
set update_name(emp_name){
    this.name=emp_name;

}
set update_number(emp_number){
    this.number=emp_number;

}
set update_id(emp_id){
    this.id=emp_id;

}
set update_location(emp_location){
    this.location=emp_location;

}
set update_role(emp_role){
    this.role=emp_role;

}
}
let emp1=new employee("Arun", 9876543210, "E101", "Chennai", "Developer");
console.log(emp1);
emp1.emp_details;
emp1.update_location="Coimbatore";
emp1.update_number=9000011111;
console.log(emp1);


let emp2=new employee("Bala", 9876543211, "E102", "Bangalore", "Tester");
console.log(emp2);
emp2.emp_details;
emp2.update_role="Automation Tester"
console.log(emp2);

let emp3=new employee("Charan", 9876543212, "E103", "Hyderabad", "Support");
console.log(emp3);
emp3.emp_details;
emp3.update_number=9000033333;
console.log(emp3);

let emp4=new employee("Dinesh", 9876543212, "E104", "Hyderabad", "Support");
console.log(emp4);
emp4.emp_details;
emp4.update_location="Chennai";
console.log(emp4);

let emp5=new employee("Ezhil", 9876543214, "E105", "Madurai", "Manager");
console.log(emp5);
emp5.emp_details;
emp5.update_location="Bangalore";
emp5.update_number=9000055555;
emp5.update_role="Senior Manager"
emp5.update_id="E505";
emp5.update_name="Karthik";
console.log(emp5);