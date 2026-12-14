STEP 1 (this week)
POST /api/auth/login anyone
GET /api/auth/me logged in

STEP 2: interns (admin only)
GET /api/interns list, search, filter
POST /api/interns create
GET /api/interns/:id one intern
PUT /api/interns/:id edit
DELETE /api/interns/:id delete (+ their tasks, submissions)

STEP 3: tasks
GET /api/tasks admin
POST /api/tasks admin
GET /api/tasks/my intern
PUT /api/tasks/:id admin: any field
intern: own task, only to "In Progress"
DELETE /api/tasks/:id admin (+ its submissions)

STEP 4: submissions + dashboard
POST /api/submissions intern
GET /api/submissions/my intern (NEW: see feedback)
GET /api/submissions admin
PUT /api/submissions/:id/review admin
GET /api/dashboard/stats logged in
