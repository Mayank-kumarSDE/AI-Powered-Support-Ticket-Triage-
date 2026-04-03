# AI Support Ticket Analyzer

This application analyzes customer support tickets using a bespoke, local NLP heuristic engine. It categorizes tickets, gauges urgency, calculates priorities, and stores metrics persistently—all presented via a dynamic React-powered Dashboard.

## Setup Instructions

### Option 1: Docker Compose (Preferred)
1. Ensure Docker Desktop is installed and running.
2. In the root directory (where `docker-compose.yml` resides), run:
   ```bash
   docker-compose up --build
   ```
3. The Vite frontend will initialize on `http://localhost:5173` and the Express Backend will run on `http://localhost:5000`.

### Option 2: Local Development
**Backend Setup:**
```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev
```

**Frontend Setup:**
```bash
cd frontend
npm install
npm run dev
```

---

## Technical Architecture & Design Notes

### Separation of Concerns
- **Controllers & Routing (`ticket.controller.ts`)**: Handles the HTTP mapping and Zod input validation layer strictly.
- **Services (`analyzer.service.ts` & `ticket.service.ts`)**: Encapsulates all business logic, executing the NLP keyword algorithms distinct from request handling logic.
- **Repository (`ticket.repository.ts`)**: An abstracted CRUD layer directly interacting with the Prisma Database driver, letting business logic remain agnostic to the DB client directly.

### Data Model & API Rationale
- **Schema Selection**: We utilized `SQLite` via Prisma for its portability and zero-configuration attributes, excellent for a self-contained demonstration app.
- **API Structure**: Kept squarely within the `REST` philosophy. A simple `POST /tickets/analyze` to submit data sequentially, and a flat `GET /tickets` returning chronological collections natively matches conventional dashboard consumption semantics exactly.
  
## Classification Approach (Local NLP)
To strictly avoid external APIs, the application uses an exact-match lexicon loop populated from `rules.json`. It maps user text words natively against JSON dictionaries. The intersection weight of standard categories (`Billing`, `Technical`) combined with severity indicators (`urgent`, `broken`) evaluates mathematically through a base heuristic. Confidences are derived from matching-to-total-word ratios ensuring transparency across analyses!

## Reflection Requirement

**Design Decisions & Trade-offs:**
- **Keyword heuristics over ML models**: Decided to use a deterministic JSON rule-engine instead of local ML deployments or Python transformers to satisfy the "Local NLP Only" requirement. This guarantees lightning-fast execution and absolutely `0` memory-intensive dependencies (like PyTorch binaries) to facilitate a lightweight, portable Docker environment. The trade-off is accuracy; strict matching cannot understand context implicitly (e.g. "I am *not* experiencing a bug" triggers a bug class).
- **Vanilla CSS styling in modern React**: Implemented raw CSS styling rather than Tailwind to emphasize raw asset control. While slightly more tedious to manage responsive bounds natively, this enabled beautiful programmatic aesthetic tuning using `glassmorphism`, CSS hover effects, and keyframes strictly.

**Customization Twist:**
- **The "Security Escelation"**: A specific categorical override was implemented. If words like `hack`, `breach`, or `leak` are triggered in the payload, the standard weighted arithmetic is bypassed, instantly escalating the ticket's priority to **`P0`**, its urgency to `true`, and modifying the category strictly to **`Security`**.
- **Rationale**: For consumer web applications, data vulnerability implies extreme legal or business liability risks. Bypassing traditional queues ensures engineering receives the memo physically instantaneously, protecting platform viability.

**Future Limitations & Improvements:**
- Incorporating NLP tokenizers like `natural` or `Compromise` for word-stemming (so "hacked" matches "hack").
- Including PostgreSQL in production instead of SQLite to mitigate concurrent write-locks in multi-threaded API architectures.
