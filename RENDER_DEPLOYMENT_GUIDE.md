# Deploy Backend to Render

## 🚀 Create Web Service on Render

### Configuration Form

Fill in these values exactly:

| Field | Value |
|-------|-------|
| **Name** | `testAndtrial07` (or any unique name) |
| **Language** | Docker |
| **Branch** | `master` |
| **Region** | Oregon (US West) |
| **Root Directory** | `todo-backend` |
| **Dockerfile Path** | `todo-backend/Dockerfile` |
| **Instance Type** | Free (or Starter $7/mo for prod) |

---

## 🔐 Environment Variables

Copy these **exactly** into the Render form:

### Variable 1
```
NAME: SPRING_DATA_MONGODB_URI
VALUE: mongodb+srv://shekharrajput7050:7050382908@cluster0.hrlfj3h.mongodb.net/tododb?appName=Cluster0
```

### Variable 2
```
NAME: SPRING_DATA_MONGODB_DATABASE
VALUE: tododb
```

### Variable 3
```
NAME: APP_JWT_SECRET
VALUE: Y2hhbmdlLXRoaXMtdG8tYS1sb25nLXNlY3VyZS1yYW5kb20tc2VjcmV0LWtleS1mb3ItcHJvZHVjdGlvbg==
```

### Variable 4
```
NAME: APP_JWT_EXPIRATION_MS
VALUE: 86400000
```

---

## 📋 Checklist

- [ ] Filled Form with Root Directory = `todo-backend`
- [ ] Added all 4 environment variables
- [ ] Clicked **Create Web Service**
- [ ] Waited for build to complete (~5-10 min)
- [ ] Backend URL appears (e.g. `https://testAndtrial07-xyz.onrender.com`)
- [ ] Tested: Visit `https://<YOUR_BACKEND_URL>/swagger-ui/index.html`

---

## ✅ After Deploy Complete

Once backend is live, you'll get a URL like:

```
https://testAndtrial07-xyz.onrender.com
```

### Update Frontend

Go to your Render Static Site settings:
- **Name:** testAndtrial-1
- Add Environment Variable:
  ```
  NAME: VITE_API_BASE_URL
  VALUE: https://testAndtrial07-xyz.onrender.com
  ```
- Click **Manual Deploy → Deploy latest commit**

### Test End-to-End

1. Open `https://testandtrial-1.onrender.com`
2. Click "Register" or "Login"
3. Check browser DevTools → Network tab
4. API calls should hit your backend URL (not localhost!)

---

## 🆘 Troubleshooting

### Build fails
- Check that `root-directory` is set to `todo-backend`
- Verify `Dockerfile` exists at `todo-backend/Dockerfile`

### "Connection refused" / 502 errors
- Verify all 4 environment variables are set correctly
- Check MongoDB Atlas network access allows Render IPs
- View logs on Render dashboard

### Frontend still calls localhost
- Verify `VITE_API_BASE_URL` env var is set on Static Site
- Check `src/services/api.js` uses `import.meta.env.VITE_API_BASE_URL`
- Redeploy frontend after setting env var

---

## 🔗 Final URLs

| Service | URL |
|---------|-----|
| Frontend (Static Site) | https://testandtrial-1.onrender.com |
| Backend (Web Service) | https://testAndtrial07-xyz.onrender.com |
| Swagger API Docs | https://testAndtrial07-xyz.onrender.com/swagger-ui/index.html |

🎉 You're now fully deployed!
