import student as sd
import operation as op

m1 = sd.student("Manee", 101, {"Math": 85, "Science": 90, "English": 78})

total = op.total(m1.marks)
average = op.average(m1.marks)

print(f"The Total is: {total} and the Average is: {average}")
m1.display()
