from wear import *; from draw import *
w=W['hoodie']; C=cells(w+[('string',8,lambda P: np.minimum(rcone(P,(.022,-.088,.73),(.024,-.104,.655),.006,.006),rcone(P,(-.022,-.088,.73),(-.024,-.104,.655),.006,.006)),'spine'),('pocket',3,front(hoodie,.05,.5,.57,.007),'hips')])
T,Z=make('hoodie',C,'red hooded sweatshirt with kangaroo pocket and white drawstrings on the front, blue jeans, white sneakers','plain red hooded sweatshirt with the hood hanging down the back, blue jeans, white sneakers'); view(T,Z,'/tmp/v.png')
