"""Trusted arithmetic kernel. Imported by the authoring CLI and bundled for the worker."""
from fractions import Fraction

# Ranges are inclusive. The last predicate constrains the operand pair.
RULES = {
    'line': (0, 10, 1, 10, lambda a,b:a+b<=10, lambda a,b:a+b),
    'array': (1, 6, 1, 8, lambda a,b:True, lambda a,b:a*b),
    'place': (1, 9, 0, 9, lambda a,b:True, lambda a,b:10*a+b),
    'clock': (1, 12, 0, 11, lambda a,b:True, lambda a,b:5*b),
    'ruler': (0, 9, 1, 10, lambda a,b:a<b, lambda a,b:b-a),
    'fraction': (1, 10, 2, 10, lambda a,b:a<=b, lambda a,b:Fraction(a,b)),
    'balance': (1, 10, 1, 10, lambda a,b:True, lambda a,b:abs(a-b)),
    'geometry': (1, 8, 1, 6, lambda a,b:True, lambda a,b:2*(a+b)),
    'chart': (1, 10, 1, 10, lambda a,b:True, lambda a,b:a+b),
    'split': (1, 10, 0, 10, lambda a,b:b<=a, lambda a,b:a-b)
}

def solve(kind,a,b):
    lo,hi,left,right,valid,op=RULES[kind]
    if type(a)!=int or type(b)!=int or not (lo<=a<=hi and left<=b<=right and valid(a,b)):
        raise ValueError('invalid operands')
    return str(op(a,b))
