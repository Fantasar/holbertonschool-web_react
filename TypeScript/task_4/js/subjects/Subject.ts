namespace Subjects {
    export class Subject {
        teacher: Teacher = {
            firstName: "",
            lastName: ""
        };
        setTeacher(teacher: Teacher): void {
            this.teacher = teacher;
        }
    }
}
