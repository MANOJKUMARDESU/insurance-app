

* Register/Signup		=>	POST	http://localhost:5000/api/v1/register
* login				=>	POST	http://localhost:5000/api/v1/login



* ADD POLICY \[ADMIN]		=> 	POST	http://localhost:5000/api/v1/admin/policy
* UPDATE POLICY \[ADMIN]		=>	PATCH	http://localhost:5000/api/v1/admin/policy/(:policyProductId)
* DELETE POLICY \[BY ADMIN]	=> 	DELETE	http://localhost:5000/api/v1/admin/policy/(:policyProductId)
* GET ALL POLICIES \[ALL] 	=> 	GET	http://localhost:5000/api/v1/admin/policies
* List Of Agents \[ADMIN] 	=>	GET 	http://localhost:5000/api/v1/admin/agents
* Create Agent \[ADMIN]		=>	POST	http://localhost:5000/api/v1/admin/agent
* Claims List	\[ADMIN]		=>	GET 	http://localhost:5000/api/v1/claimslist
* claim details \[ADMIN]		=>	GET 	http://localhost:5000/api/v1/claims/(:claimid)
* update status claim \[ADMIN]	=>	PUT	http://localhost:5000/api/v1/claims/(:claimid)/status
* Assign agent to policy \[AD] 	=>	PUT	http://localhost:5000/api/v1/admin/policies/(:userpolicyid)/assign



* ALL polices \[user]		=>	GET 	http://localhost:5000/api/v1/customer/allpolicies
* Purchase Policy \[user]	=>	POST	http://localhost:5000/api/v1/customer/policies/(:policyProductId)/purchase
* Cancel Policy \[user]		=> 	PUT 	http://localhost:5000/api/v1/customer/policies/(:policyProductId)/cancel
* View all Polices \[user]	=> 	GET 	http://localhost:5000/api/v1/customer/mypolicies 
* Submit a Claim \[user]		=>	POST	http://localhost:5000/api/v1/submit-claims 
* Claims List	\[USER]		=>	GET 	http://localhost:5000/api/v1/claimslist
* Payment User policy \[user]	=> 	POST	http://localhost:5000/api/v1/payments
* payments list \[user]		=>	GET 	http://localhost:5000/api/v1/payments/user



&nbsp;	

* Claims List	\[AGENT]		=>	GET 	http://localhost:5000/api/v1/claimslist
* update status claim \[AGENT]	=>	PUT	http://localhost:5000/api/v1/claims/(:claimid)/status
* Customers list \[AGENT]	=>	GET	http://localhost:5000/api/v1/agent/customers
* Approve Policy \[AGENT]	=>	PUT	http://localhost:5000/api/v1/agent/approvepolicy/(:userpolicyid)
* claim approval \[AGENT]	=>	PUT	http://localhost:5000/api/v1/agent/approveclaim/(:claimid)
* policies of a customer \[AG] 	=>	GET 	http://localhost:5000/api/v1/agent/customer/(:userid)/policies
* claims of user \[AGENT]	=>	GET	http://localhost:5000/api/v1/agent/claims
  



