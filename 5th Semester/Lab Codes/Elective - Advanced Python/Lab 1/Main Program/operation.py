def total(marks):
    return sum(marks.values())

def average(marks):
    total_marks = total(marks)
    return total_marks / len(marks)