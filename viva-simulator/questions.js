/**
 * Progressive 5-stage Viva & Oral Exam curriculum.
 * Each subject progresses through:
 *  1. Foundations (Core definition & intuition)
 *  2. Mechanism (How it works step-by-step)
 *  3. Analysis & Trade-offs (Complexity, performance, or design trade-offs)
 *  4. Edge Cases & Pitfalls (Failure modes, constraints, subtle bugs)
 *  5. Synthesis & Application (Real-world or system-level design choice)
 */

export const STAGE_LABELS = [
  "Foundations",
  "Mechanism",
  "Analysis & Trade-offs",
  "Edge Cases & Pitfalls",
  "Synthesis & Application"
];

export const SUBJECTS = [
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    subtitle: "Searching, sorting, complexity, and algorithmic trade-offs",
    icon: "⚡",
    estimatedMinutes: 8,
    questions: [
      {
        level: 1,
        stage: "Foundations",
        question: "In an oral exam setting, how would you define Binary Search, and what strict precondition must the input satisfy before you can apply it?",
        hint: "Think about how the search space shrinks and what property the array must have.",
        concepts: [
          {
            label: "Sorted input precondition",
            weight: 35,
            patterns: ["sort", "ordered", "monotonic", "ascending", "descending"]
          },
          {
            label: "Halving / divide-and-conquer search space",
            weight: 40,
            patterns: ["half", "halv", "middle", "mid", "divide", "split", "discard"]
          },
          {
            label: "Random access / indexed structure",
            weight: 25,
            patterns: ["random access", "index", "array", "o(1) access", "direct access"]
          }
        ],
        misconception: {
          patterns: ["unsorted", "linked list is o(log n)", "works on any array"],
          message: "Careful: Binary search requires a sorted (monotonic) sequence and O(1) random access. On an unsorted array or a standard singly linked list, you cannot achieve O(log n) search."
        },
        modelAnswer: "Binary search is a divide-and-conquer algorithm that locates a target in a sorted, random-access collection (like an array) by comparing the target to the middle element and discarding half of the remaining search space on each step. Its strict precondition is that the elements must be ordered (monotonic).",
        followUp: {
          high: "Clear and precise. You nailed both the halving mechanism and the ordering precondition.",
          mid: "Good intuition, though an examiner will expect you to explicitly state the sorted precondition and random-access requirement.",
          low: "Remember to anchor your definition on two pillars: a sorted input and halving the search space via the middle element."
        }
      },
      {
        level: 2,
        stage: "Mechanism",
        question: "Walk me through how Merge Sort works, and explain why it guarantees predictable performance regardless of input order.",
        hint: "Contrast its splitting phase and merging phase, and think about whether pivot choice affects it.",
        concepts: [
          {
            label: "Recursive split into halves",
            weight: 30,
            patterns: ["divide", "split", "half", "halves", "recurs", "base case", "single element"]
          },
          {
            label: "Linear-time merge of sorted subarrays",
            weight: 40,
            patterns: ["merge", "two pointer", "combine", "compare", "sorted subarray", "sorted halves"]
          },
          {
            label: "Input-independent O(n log n) guarantee",
            weight: 30,
            patterns: ["always", "worst", "regardless", "n log n", "ologn", "balance", "pivot"]
          }
        ],
        misconception: {
          patterns: ["in-place", "o(1) space", "no extra memory"],
          message: "Watch out: Standard array-based Merge Sort is NOT in-place—it requires O(n) auxiliary space for merging."
        },
        modelAnswer: "Merge Sort recursively divides the array into two halves until each subarray has size 1 (trivially sorted), then merges pairs of sorted subarrays in linear time using two pointers. Because it always splits strictly in half rather than partitioning around a data-dependent pivot, its recursion tree always has depth log n, guaranteeing O(n log n) even in the worst case.",
        followUp: {
          high: "Strong walkthrough—highlighting the deterministic midpoint split explains the worst-case guarantee cleanly.",
          mid: "You covered the core flow; make sure to explicitly connect the fixed midpoint split to why worst-case stays O(n log n).",
          low: "Focus on the two phases: recursive halving down to size 1, then linear-time merging of sorted halves."
        }
      },
      {
        level: 3,
        stage: "Analysis & Trade-offs",
        question: "Compare Quick Sort and Merge Sort in terms of time complexity, space complexity, and cache locality. When would you prefer one over the other?",
        hint: "Think about worst-case vs average-case, auxiliary memory, and stability.",
        concepts: [
          {
            label: "Quick Sort worst-case O(n^2) vs average O(n log n)",
            weight: 30,
            patterns: ["n^2", "n2", "quadratic", "worst case", "pivot", "average"]
          },
          {
            label: "Space trade-off: O(log n) stack vs O(n) auxiliary",
            weight: 30,
            patterns: ["in-place", "in place", "o(n) space", "auxiliary", "stack", "extra space", "memory"]
          },
          {
            label: "Cache locality / practical speed vs stability",
            weight: 40,
            patterns: ["cache", "locality", "stabl", "contiguous", "linked list", "external"]
          }
        ],
        modelAnswer: "Both average O(n log n), but Merge Sort guarantees O(n log n) worst-case and is stable, at the cost of O(n) auxiliary memory. Quick Sort is in-place (O(log n) stack space) and has superior cache locality on contiguous arrays, making it faster in practice, though a poor pivot degrades it to O(n^2). Prefer Merge Sort for stability, linked lists, or external sorting; prefer Quick Sort (or Introsort) for in-memory array sorting.",
        followUp: {
          high: "Excellent comparative analysis—balancing asymptotic bounds with cache locality and stability is exactly what viva examiners look for.",
          mid: "Solid comparison. Adding a note on stability or cache locality would elevate this to a top-tier answer.",
          low: "Try structuring comparisons along three axes: worst-case time, auxiliary space, and stability/cache behavior."
        }
      },
      {
        level: 4,
        stage: "Edge Cases & Pitfalls",
        question: "What subtle integer-overflow bug can happen when computing the midpoint in Binary Search, and what happens if your loop condition or pointer update is off by one?",
        hint: "Consider `(low + high) / 2` in fixed-width integers, and infinite loops when `low` and `high` are adjacent.",
        concepts: [
          {
            label: "Overflow in (low + high) / 2",
            weight: 40,
            patterns: ["overflow", "low + high", "32-bit", "max_value", "int_max", "exceed"]
          },
          {
            label: "Safe formula: low + (high - low) / 2",
            weight: 30,
            patterns: ["high - low", "low +", "unsigned right shift", ">>>"]
          },
          {
            label: "Infinite loop / off-by-one boundary update",
            weight: 30,
            patterns: ["infinite", "off by one", "off-by-one", "mid + 1", "mid - 1", "stuck", "terminat"]
          }
        ],
        modelAnswer: "In languages with fixed-width integers, `(low + high) / 2` can overflow if `low + high` exceeds `INT_MAX`, producing a negative index. The safe alternative is `low + (high - low) / 2`. Additionally, failing to exclude `mid` (e.g., setting `low = mid` instead of `low = mid + 1` when `low` and `high` are adjacent) can cause an infinite loop.",
        followUp: {
          high: "Spot on! Both the overflow fix and the termination invariant are classic viva traps you handled cleanly.",
          mid: "You caught part of the pitfall; remember to mention both the arithmetic overflow fix and the off-by-one infinite loop.",
          low: "Key takeaway: write `low + (high - low) / 2` to prevent overflow, and ensure the search interval strictly shrinks every iteration."
        }
      },
      {
        level: 5,
        stage: "Synthesis & Application",
        question: "Suppose you are designing an in-memory index for 100 million time-ordered log records that receives frequent appends and range queries (e.g., 'all logs between t1 and t2'). Would you use a Hash Table, a sorted array with Binary Search, or a B+ Tree / Skip List? Justify your choice.",
        hint: "Evaluate each structure on range queries, append cost, and memory/cache behavior.",
        concepts: [
          {
            label: "Hash Table fails range queries",
            weight: 30,
            patterns: ["hash", "range", "unordered", "point lookup", "scan"]
          },
          {
            label: "Sorted array has O(n) arbitrary insert cost (unless append-only)",
            weight: 30,
            patterns: ["array", "shift", "insert", "resize", "append-only", "append only"]
          },
          {
            label: "B+ Tree / Skip List supports O(log n) search + efficient range scan",
            weight: 40,
            patterns: ["b+ tree", "b+tree", "b tree", "skip list", "leaf", "linked", "range", "log n"]
          }
        ],
        modelAnswer: "A Hash Table is unsuitable because it doesn't preserve order, making range queries O(n). A plain sorted array works if timestamps are strictly monotonic append-only, but any out-of-order insert or deletion costs O(n) shifts. A B+ Tree (or Skip List) is the strongest general choice: it gives O(log n) lookups and insertions, and its linked leaf nodes allow sequential O(log n + k) range scans with great cache locality.",
        followUp: {
          high: "Outstanding synthesis—you ruled out Hash Tables for range scans, weighed array mutation costs, and justified B+ Tree leaf linking.",
          mid: "Good architectural reasoning. Make sure you explicitly contrast all three options against range queries and write costs.",
          low: "In system design vivas, test every candidate structure against both read patterns (range queries) and write patterns (inserts/appends)."
        }
      }
    ]
  },
  {
    id: "os",
    title: "Operating Systems",
    subtitle: "Processes, threads, scheduling, deadlocks, and virtual memory",
    icon: "🖥️",
    estimatedMinutes: 8,
    questions: [
      {
        level: 1,
        stage: "Foundations",
        question: "What is the fundamental difference between a Process and a Thread, and why is switching between threads faster than switching between processes?",
        hint: "Think about address spaces, shared resources, and TLB/page table state.",
        concepts: [
          {
            label: "Isolated vs shared address space",
            weight: 45,
            patterns: ["address space", "memory", "heap", "isolated", "share", "pcb"]
          },
          {
            label: "Thread owns stack & registers",
            weight: 25,
            patterns: ["stack", "register", "program counter", "pc", "tcb"]
          },
          {
            label: "Context switch avoids page-table / TLB flush",
            weight: 30,
            patterns: ["context switch", "tlb", "page table", "cache", "overhead", "flush"]
          }
        ],
        modelAnswer: "A process is an independent execution unit with its own isolated virtual address space, file descriptors, and resources. A thread is a lightweight execution unit within a process that shares the process's heap, code, and open files, while keeping its own stack, registers, and program counter. Thread context switches are faster because the OS does not need to switch page tables or invalidate the TLB.",
        followUp: {
          high: "Crisp and accurate—mentioning TLB/page-table preservation is the exact detail examiners love.",
          mid: "Good distinction on memory sharing; tying it to TLB/page-table switching makes the performance explanation complete.",
          low: "Anchor your answer on: processes isolate address spaces, threads share them (keeping only private stacks/registers)."
        }
      },
      {
        level: 2,
        stage: "Mechanism",
        question: "How does Virtual Memory translate a virtual address to a physical address using a Page Table, and what role does the TLB play?",
        hint: "Describe virtual page number + offset, page table lookup, and hardware caching.",
        concepts: [
          {
            label: "Virtual address split into VPN and page offset",
            weight: 35,
            patterns: ["page number", "vpn", "offset", "split", "bits"]
          },
          {
            label: "Page table maps VPN to physical frame (PFN)",
            weight: 35,
            patterns: ["page table", "frame", "pfn", "physical", "mmu", "page fault"]
          },
          {
            label: "TLB caches recent translations",
            weight: 30,
            patterns: ["tlb", "translation lookaside", "cache", "hit", "miss", "fast"]
          }
        ],
        modelAnswer: "The MMU splits a virtual address into a Virtual Page Number (VPN) and a page offset. It first checks the TLB (Translation Lookaside Buffer), a fast hardware cache of recent VPN-to-frame mappings. On a TLB hit, the physical frame number is combined with the unchanged offset immediately. On a TLB miss, the hardware or OS walks the page table in RAM (or triggers a page fault if not resident).",
        followUp: {
          high: "Very clear explanation of the MMU, VPN/offset split, and TLB fast path.",
          mid: "Good grasp of page tables; be sure to highlight that the page offset passes through unchanged and the TLB avoids extra RAM lookups.",
          low: "Walk through it step-by-step: VPN + offset → TLB check → Page Table lookup → Physical Frame + offset."
        }
      },
      {
        level: 3,
        stage: "Analysis & Trade-offs",
        question: "Compare Preemptive vs. Non-Preemptive CPU scheduling. What trade-offs arise with Round Robin's time quantum size?",
        hint: "Think about responsiveness vs context-switch overhead when the quantum is too small or too large.",
        concepts: [
          {
            label: "Preemptive interrupts running task; non-preemptive waits for yield/block",
            weight: 30,
            patterns: ["interrupt", "timer", "yield", "block", "starv", "preempt"]
          },
          {
            label: "Too small quantum increases context-switch overhead",
            weight: 35,
            patterns: ["small", "overhead", "context switch", "thrash", "wasted"]
          },
          {
            label: "Too large quantum degrades to FCFS / poor responsiveness",
            weight: 35,
            patterns: ["large", "fcfs", "fifo", "response", "latency", "interactive"]
          }
        ],
        modelAnswer: "Preemptive scheduling can forcibly pause a running process via timer interrupts to ensure fairness and responsiveness, whereas non-preemptive scheduling lets a process run until it blocks or yields. In Round Robin, a very small time quantum hurts throughput due to frequent context-switch overhead, while a very large quantum degrades behavior toward FCFS, hurting interactive response time.",
        followUp: {
          high: "Balanced trade-off analysis—clearly connecting quantum extremes to overhead and FCFS degradation.",
          mid: "Good coverage of Round Robin; make sure to contrast both extremes (too small vs too large).",
          low: "Always frame Round Robin's quantum as a balance between responsiveness (small quantum) and low context-switch overhead (large quantum)."
        }
      },
      {
        level: 4,
        stage: "Edge Cases & Pitfalls",
        question: "State the four Coffman conditions required for a Deadlock to occur, and explain what happens if you break just one of them—such as Circular Wait.",
        hint: "List Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait, and show how resource ordering prevents deadlocks.",
        concepts: [
          {
            label: "Mutual Exclusion & Hold and Wait",
            weight: 30,
            patterns: ["mutual exclusion", "hold and wait", "hold-and-wait"]
          },
          {
            label: "No Preemption & Circular Wait",
            weight: 30,
            patterns: ["no preemption", "circular wait", "cycle"]
          },
          {
            label: "Breaking Circular Wait via lock/resource ordering",
            weight: 40,
            patterns: ["order", "hierarchy", "rank", "number", "prevent", "impossible", "break"]
          }
        ],
        modelAnswer: "Deadlock requires all four Coffman conditions simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Because all four are necessary, breaking any single condition makes deadlock impossible. For example, enforcing a strict global ordering on resource acquisition (always acquiring lock A before lock B) breaks Circular Wait and prevents deadlock.",
        followUp: {
          high: "Textbook precision—naming all four conditions and tying Circular Wait to lock ordering is spot on.",
          mid: "You got most of the conditions; in a viva, list all four explicitly and give a concrete way to break one.",
          low: "Memorize the four Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait."
        }
      },
      {
        level: 5,
        stage: "Synthesis & Application",
        question: "A production server suddenly exhibits 99% disk I/O, near-zero CPU utilization, and severe latency spikes after a memory-heavy deployment. Diagnose what is happening and how you would mitigate it.",
        hint: "Think about working sets, page faults, and Thrashing.",
        concepts: [
          {
            label: "Diagnosis: Thrashing (working set exceeds physical RAM)",
            weight: 45,
            patterns: ["thrash", "working set", "page fault", "swap", "ram", "physical memory"]
          },
          {
            label: "Why CPU drops: processes block waiting on swap I/O",
            weight: 25,
            patterns: ["block", "wait", "disk", "swap", "i/o", "io"]
          },
          {
            label: "Mitigation: reduce multiprogramming / add RAM / fix leaks",
            weight: 30,
            patterns: ["reduce", "suspend", "kill", "limit", "cgroup", "add ram", "memory leak", "working-set"]
          }
        ],
        modelAnswer: "The system is thrashing: the combined working sets of active processes exceed physical RAM, causing constant page faults and swapping to disk. Because processes spend most of their time blocked on disk I/O, CPU utilization collapses. Mitigations include reducing the degree of multiprogramming (suspending or throttling processes via cgroups/limits), fixing memory leaks, or adding physical RAM.",
        followUp: {
          high: "Sharp diagnosis! Connecting high swap I/O + low CPU directly to thrashing and working-set overflow is dead-on.",
          mid: "You identified the memory pressure; explicitly naming 'thrashing' and 'working set' will make your answer sharper.",
          low: "When disk I/O spikes and CPU drops together, think Thrashing: processes are constantly paging instead of computing."
        }
      }
    ]
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    subtitle: "ACID, normalization, indexing, concurrency, and isolation",
    icon: "🗄️",
    estimatedMinutes: 8,
    questions: [
      {
        level: 1,
        stage: "Foundations",
        question: "Explain the ACID properties of a database transaction, and give a concrete example of why Atomicity matters.",
        hint: "Cover Atomicity, Consistency, Isolation, Durability, and use a classic bank transfer example.",
        concepts: [
          {
            label: "Atomicity (all-or-nothing)",
            weight: 30,
            patterns: ["atomic", "all or nothing", "all-or-nothing", "rollback", "undo"]
          },
          {
            label: "Consistency & Isolation",
            weight: 30,
            patterns: ["consisten", "invariant", "isolat", "concurrent"]
          },
          {
            label: "Durability (persists after crash)",
            weight: 20,
            patterns: ["durab", "persist", "crash", "disk", "wal", "log"]
          },
          {
            label: "Concrete example (e.g., bank transfer)",
            weight: 20,
            patterns: ["transfer", "bank", "debit", "credit", "example", "fail"]
          }
        ],
        modelAnswer: "ACID stands for Atomicity (a transaction succeeds completely or rolls back completely), Consistency (it moves the database from one valid state to another, preserving constraints), Isolation (concurrent transactions don't corrupt each other's intermediate state), and Durability (committed changes survive crashes via logs/disk). For example, in a bank transfer, Atomicity guarantees that if debiting Account A succeeds but crediting Account B fails, the debit is rolled back so money isn't lost.",
        followUp: {
          high: "Complete and well-illustrated—your example makes Atomicity immediately concrete.",
          mid: "Good summary of ACID; adding a brief real-world example strengthens an oral answer.",
          low: "Make sure you clearly define all four letters—Atomicity, Consistency, Isolation, Durability—and pair one with a concrete example."
        }
      },
      {
        level: 2,
        stage: "Mechanism",
        question: "How does a Write-Ahead Log (WAL) enable both Atomicity and Durability during a sudden power failure?",
        hint: "Think about logging before modifying data pages, and Redo/Undo recovery.",
        concepts: [
          {
            label: "Log records flushed to disk before data pages",
            weight: 45,
            patterns: ["before", "disk", "flush", "sequential", "append", "log first"]
          },
          {
            label: "Redo committed transactions (Durability)",
            weight: 27.5,
            patterns: ["redo", "replay", "commit", "durab"]
          },
          {
            label: "Undo uncommitted transactions (Atomicity)",
            weight: 27.5,
            patterns: ["undo", "rollback", "uncommitted", "abort", "atomic"]
          }
        ],
        modelAnswer: "With Write-Ahead Logging, every modification is appended to an on-disk log before the corresponding data page is updated in place. After a crash, recovery scans the WAL: committed transactions whose data pages weren't flushed yet are redone (ensuring Durability), while uncommitted transactions that had partially written pages are undone (ensuring Atomicity).",
        followUp: {
          high: "Excellent! Explaining both the write-ordering rule and Redo/Undo recovery shows deep understanding.",
          mid: "Good intuition on logging first; explicitly mentioning Redo for Durability and Undo for Atomicity completes the mechanism.",
          low: "Remember the two rules of WAL: log before modifying data pages, then use Redo (committed) and Undo (uncommitted) on recovery."
        }
      },
      {
        level: 3,
        stage: "Analysis & Trade-offs",
        question: "Why do we sometimes intentionally denormalize a database schema even after normalizing it to 3NF or BCNF?",
        hint: "Consider read-heavy analytical workloads vs write anomalies and join costs.",
        concepts: [
          {
            label: "Normalization reduces redundancy and update anomalies",
            weight: 30,
            patterns: ["redundan", "anomal", "insert", "update", "delete", "integrity"]
          },
          {
            label: "Denormalization avoids expensive multi-table JOINs",
            weight: 40,
            patterns: ["join", "read", "latency", "performance", "query", "olap"]
          },
          {
            label: "Trade-off: extra storage and write/sync complexity",
            weight: 30,
            patterns: ["write", "sync", "stale", "storage", "duplicat", "trade-off", "tradeoff"]
          }
        ],
        modelAnswer: "Normalization (3NF/BCNF) eliminates data redundancy and prevents insert, update, and delete anomalies. However, it scatters related data across many tables, making read queries require expensive JOINs. In read-heavy systems, we intentionally denormalize hot paths to pre-join or duplicate data for faster reads, accepting higher storage use and the burden of keeping duplicated writes consistent.",
        followUp: {
          high: "Clear trade-off framing—balancing read speed against write/consistency overhead is the core answer.",
          mid: "Good point on JOINs; be sure to also mention the cost of denormalization (write complexity / consistency risk).",
          low: "Frame this as a read-vs-write trade-off: normalization protects write integrity, denormalization accelerates reads by reducing JOINs."
        }
      },
      {
        level: 4,
        stage: "Edge Cases & Pitfalls",
        question: "What is a Phantom Read, and why doesn't standard row-level locking under Read Committed prevent it?",
        hint: "Think about new rows inserted matching a WHERE range, and gap/predicate locks or MVCC snapshots.",
        concepts: [
          {
            label: "New rows appear/disappear in a repeated range query",
            weight: 40,
            patterns: ["new row", "insert", "range", "where", "appear", "re-run", "twice"]
          },
          {
            label: "Row locks only lock existing rows, not gaps",
            weight: 30,
            patterns: ["existing row", "gap", "doesn't exist", "not yet", "lock"]
          },
          {
            label: "Prevented by Serializable / Gap Locks / Snapshot Isolation",
            weight: 30,
            patterns: ["serializable", "gap lock", "next-key", "predicate", "snapshot", "mvcc"]
          }
        ],
        modelAnswer: "A phantom read occurs when a transaction executes the same range query twice and sees newly inserted (or deleted) rows from another committed transaction in the second result. Row-level locks under Read Committed only protect existing rows—they cannot lock rows that don't exist yet. Preventing phantoms requires range/gap locks (next-key locking) or Serializable/Snapshot isolation.",
        followUp: {
          high: "Precise! Distinguishing existing-row locks from non-existent range gaps is the exact insight needed.",
          mid: "Good description of phantom reads; adding why row locks fail (can't lock non-existent rows) makes it airtight.",
          low: "Key idea: a phantom is a newly inserted row matching a range query; row locks only lock existing rows, so you need gap locks or Serializable isolation."
        }
      },
      {
        level: 5,
        stage: "Synthesis & Application",
        question: "A query `SELECT * FROM orders WHERE status = 'PENDING' AND created_at > '2026-01-01'` is slow on a 50M-row table. How would you design a composite index for it, and why does column order in the index matter?",
        hint: "Think about equality vs range columns in a B-Tree index (`status` first vs `created_at` first) and covering indexes.",
        concepts: [
          {
            label: "Composite index (status, created_at)",
            weight: 35,
            patterns: ["status, created_at", "composite", "multi-column", "compound"]
          },
          {
            label: "Equality column before range column (leftmost prefix)",
            weight: 40,
            patterns: ["equality", "range", "leftmost", "prefix", "order", "selectiv"]
          },
          {
            label: "Mention covering index or cardinality/selectivity",
            weight: 25,
            patterns: ["covering", "include", "cardinality", "selectiv", "index-only"]
          }
        ],
        modelAnswer: "Create a composite B-Tree index on `(status, created_at)`. Column order matters because B-Tree indexes follow the leftmost-prefix rule: placing the equality predicate (`status`) first narrows the tree to a single contiguous slice where `created_at` is already sorted, allowing an efficient range scan. Reversing them (`created_at, status`) forces scanning all rows after the date regardless of status. If `SELECT *` isn't needed, a covering index avoids heap lookups too.",
        followUp: {
          high: "Masterful answer! 'Equality before range' and leftmost-prefix reasoning are essential database engineering skills.",
          mid: "Good choice of composite index; make sure to clearly explain the equality-before-range rule.",
          low: "Remember the golden B-Tree rule: put equality columns (`=`) before range columns (`>`, `<`) in a composite index."
        }
      }
    ]
  },
  {
    id: "cn",
    title: "Computer Networks",
    subtitle: "TCP/UDP, DNS, HTTP, congestion control, and TLS",
    icon: "🌐",
    estimatedMinutes: 8,
    questions: [
      {
        level: 1,
        stage: "Foundations",
        question: "Compare TCP and UDP. Why would a real-time video call or multiplayer game choose UDP over TCP?",
        hint: "Think about reliability, head-of-line blocking, and latency vs packet loss.",
        concepts: [
          {
            label: "TCP: connection-oriented, reliable, ordered",
            weight: 35,
            patterns: ["reliable", "order", "handshake", "ack", "retransmit", "connection"]
          },
          {
            label: "UDP: connectionless, best-effort, low overhead",
            weight: 30,
            patterns: ["connectionless", "best effort", "best-effort", "no handshake", "lightweight", "datagram"]
          },
          {
            label: "Avoids head-of-line blocking / retransmission stalls",
            weight: 35,
            patterns: ["head-of-line", "head of line", "latency", "stale", "delay", "real-time", "realtime", "stall"]
          }
        ],
        modelAnswer: "TCP is connection-oriented and guarantees reliable, in-order byte delivery via acknowledgments and retransmissions. UDP is connectionless and sends independent datagrams with minimal overhead and no delivery guarantees. Real-time video or gaming prefers UDP because waiting for TCP retransmissions causes head-of-line blocking and latency spikes—stale frames are useless, so it's better to drop a lost packet and keep moving.",
        followUp: {
          high: "Spot on! Calling out head-of-line blocking and stale-frame tolerance shows real understanding.",
          mid: "Good comparison; explicitly connecting TCP retransmissions to latency spikes in real-time apps will sharpen your answer.",
          low: "Contrast TCP's reliability/ordering guarantees with UDP's low-latency, no-retransmission model for real-time data."
        }
      },
      {
        level: 2,
        stage: "Mechanism",
        question: "Walk through the TCP 3-way handshake and explain what problem it solves.",
        hint: "Mention SYN, SYN-ACK, ACK, and initial sequence numbers (ISNs).",
        concepts: [
          {
            label: "SYN → SYN-ACK → ACK sequence",
            weight: 45,
            patterns: ["syn", "syn-ack", "ack"]
          },
          {
            label: "Synchronizes Initial Sequence Numbers (ISN)",
            weight: 30,
            patterns: ["sequence number", "isn", "synchroniz"]
          },
          {
            label: "Verifies two-way reachability before data transfer",
            weight: 25,
            patterns: ["both", "two-way", "bidirectional", "reachab", "establish", "agree"]
          }
        ],
        modelAnswer: "First, the client sends a SYN segment with its Initial Sequence Number (ISN). Second, the server replies with SYN-ACK, acknowledging the client's ISN (+1) and sending its own ISN. Third, the client sends an ACK acknowledging the server's ISN (+1). This proves bidirectional reachability and synchronizes sequence numbers in both directions before application data flows.",
        followUp: {
          high: "Clean walkthrough—mentioning both bidirectional verification and ISN synchronization nails it.",
          mid: "You got the packet sequence right; be sure to state why it's 3 steps (synchronizing sequence numbers both ways).",
          low: "Trace the 3 packets: Client SYN → Server SYN-ACK → Client ACK, synchronizing sequence numbers in both directions."
        }
      },
      {
        level: 3,
        stage: "Analysis & Trade-offs",
        question: "Explain the difference between TCP Flow Control and TCP Congestion Control.",
        hint: "Who is each mechanism protecting—the receiver's buffer or the intermediate network?",
        concepts: [
          {
            label: "Flow Control protects the receiver (rwnd / buffer)",
            weight: 45,
            patterns: ["receiver", "buffer", "rwnd", "receive window", "overwhelm"]
          },
          {
            label: "Congestion Control protects the network (cwnd / routers)",
            weight: 45,
            patterns: ["network", "router", "cwnd", "congestion window", "packet loss", "slow start", "aimd"]
          },
          {
            label: "Effective window is min(rwnd, cwnd)",
            weight: 10,
            patterns: ["min", "minimum", "both"]
          }
        ],
        modelAnswer: "Flow Control prevents a fast sender from overwhelming a slow receiver's buffer; the receiver advertises its available buffer space via the Receive Window (`rwnd`). Congestion Control prevents the sender from overwhelming the intermediate network/routers; the sender maintains a Congestion Window (`cwnd`) adjusted via Slow Start and AIMD based on packet loss or RTT signals. The sender transmits at most `min(rwnd, cwnd)` unacknowledged bytes.",
        followUp: {
          high: "Crystal clear! Separating receiver protection (`rwnd`) from network protection (`cwnd`) is the key distinction.",
          mid: "Good separation of receiver vs network; mentioning `rwnd` and `cwnd` makes it even stronger.",
          low: "Remember: Flow Control = protect the receiver (`rwnd`); Congestion Control = protect the network (`cwnd`)."
        }
      },
      {
        level: 4,
        stage: "Edge Cases & Pitfalls",
        question: "Why does TCP have a `TIME_WAIT` state after closing a connection, and what can go wrong if a high-traffic server accumulates thousands of `TIME_WAIT` sockets?",
        hint: "Think about delayed duplicate packets in the network and ephemeral port exhaustion.",
        concepts: [
          {
            label: "Absorb delayed/duplicate packets (2*MSL)",
            weight: 45,
            patterns: ["delay", "duplicate", "stale", "msl", "2msl", "final ack", "stray"]
          },
          {
            label: "Ensure the passive closer received the final ACK",
            weight: 25,
            patterns: ["final ack", "retransmit", "fin"]
          },
          {
            label: "Pitfall: Ephemeral port exhaustion / memory",
            weight: 30,
            patterns: ["port", "exhaust", "ephemeral", "65535", "socket", "file descriptor"]
          }
        ],
        modelAnswer: "`TIME_WAIT` lasts 2×MSL (Maximum Segment Lifetime) for two reasons: to ensure the remote peer received the final ACK (handling a retransmitted FIN), and to let any delayed duplicate packets expire before the same 4-tuple (IP/port pair) is reused. On a high-traffic server making many outbound connections, thousands of `TIME_WAIT` sockets can exhaust ephemeral ports.",
        followUp: {
          high: "Impressive depth! Covering 2×MSL, final ACK reliability, and ephemeral port exhaustion hits every mark.",
          mid: "Good grasp of delayed packets; don't forget the operational pitfall of ephemeral port exhaustion.",
          low: "`TIME_WAIT` prevents stale packets from corrupting a new connection on the same port, but too many can exhaust ephemeral ports."
        }
      },
      {
        level: 5,
        stage: "Synthesis & Application",
        question: "Trace everything that happens at the network level from the moment a user types `https://example.com` and presses Enter until the first HTML byte arrives.",
        hint: "Include DNS resolution, TCP handshake, TLS handshake, and HTTP request.",
        concepts: [
          {
            label: "DNS resolution (cache → recursive resolver → IP)",
            weight: 25,
            patterns: ["dns", "ip address", "resolv", "cache"]
          },
          {
            label: "TCP 3-way handshake",
            weight: 25,
            patterns: ["tcp", "handshake", "syn"]
          },
          {
            label: "TLS handshake (certificate verification + key exchange)",
            weight: 30,
            patterns: ["tls", "ssl", "certificate", "encrypt", "key", "https"]
          },
          {
            label: "HTTP GET request and response",
            weight: 20,
            patterns: ["http", "get", "request", "response", "html"]
          }
        ],
        modelAnswer: "1) The browser checks caches and resolves `example.com` to an IP via DNS. 2) It opens a TCP connection to port 443 using the 3-way handshake (SYN, SYN-ACK, ACK). 3) Over TCP, it performs a TLS handshake to verify the server's certificate and negotiate symmetric session keys. 4) Finally, it sends an encrypted HTTP GET request, and the server streams back the HTTP response containing the HTML.",
        followUp: {
          high: "Seamless end-to-end trace—DNS, TCP, TLS, and HTTP all in the right order!",
          mid: "Solid flow; make sure you don't skip the TLS handshake since the URL uses `https://`.",
          low: "Keep the 4-stage pipeline in mind: DNS (name → IP) → TCP (connection) → TLS (encryption) → HTTP (GET/response)."
        }
      }
    ]
  },
  {
    id: "oop",
    title: "Object-Oriented Programming",
    subtitle: "Encapsulation, polymorphism, SOLID principles, and design patterns",
    icon: "🧩",
    estimatedMinutes: 8,
    questions: [
      {
        level: 1,
        stage: "Foundations",
        question: "What is Polymorphism in OOP, and how does compile-time (static) polymorphism differ from runtime (dynamic) polymorphism?",
        hint: "Think about method overloading vs method overriding / virtual dispatch.",
        concepts: [
          {
            label: "One interface, multiple implementations/behaviors",
            weight: 30,
            patterns: ["many forms", "interface", "same name", "different", "behavior", "type"]
          },
          {
            label: "Compile-time: method overloading (signature)",
            weight: 35,
            patterns: ["compile", "static", "overload", "parameter", "signature"]
          },
          {
            label: "Runtime: method overriding / dynamic dispatch",
            weight: 35,
            patterns: ["runtime", "run-time", "dynamic", "overrid", "virtual", "vtable", "subclass"]
          }
        ],
        modelAnswer: "Polymorphism lets a single interface or method name represent different underlying behaviors. Compile-time (static) polymorphism is achieved via method overloading, where the compiler picks the method based on parameter types/counts. Runtime (dynamic) polymorphism is achieved via method overriding and inheritance/interfaces, where the exact implementation is resolved at runtime via dynamic dispatch (e.g., a vtable) based on the actual object type.",
        followUp: {
          high: "Clean distinction between static overloading and dynamic overriding/dispatch!",
          mid: "Good explanation; explicitly naming overloading (compile-time) and overriding (runtime) makes it crystal clear.",
          low: "Remember: Compile-time = Overloading (parameter signatures); Runtime = Overriding (resolved by actual object type)."
        }
      },
      {
        level: 2,
        stage: "Mechanism",
        question: "Why is 'Composition over Inheritance' a widely recommended design principle, and how does it work in practice?",
        hint: "Think about tight coupling, fragile base classes, and swapping behaviors at runtime.",
        concepts: [
          {
            label: "Inheritance creates tight coupling / fragile base class",
            weight: 35,
            patterns: ["tight", "coupl", "fragile", "base class", "hierarch", "rigid"]
          },
          {
            label: "Composition uses 'has-a' delegation to injected objects",
            weight: 35,
            patterns: ["has-a", "has a", "delegat", "field", "inject", "component", "interface"]
          },
          {
            label: "Enables runtime flexibility and avoids class explosion",
            weight: 30,
            patterns: ["runtime", "swap", "flexib", "explosion", "test", "mock"]
          }
        ],
        modelAnswer: "Inheritance ('is-a') tightly couples subclasses to a parent's implementation—changes in the base class can break subclasses, and single inheritance limits mixing behaviors. Composition ('has-a') builds behavior by holding references to small, focused interfaces and delegating work to them. This avoids class explosion, simplifies unit testing, and allows swapping behaviors at runtime.",
        followUp: {
          high: "Well articulated—coupling, class explosion, and runtime delegation are the exact reasons.",
          mid: "Good grasp of 'has-a' vs 'is-a'; highlighting runtime swappability and loose coupling adds depth.",
          low: "Focus on why inheritance gets rigid (tight coupling) and how composition solves it by delegating to injected interfaces."
        }
      },
      {
        level: 3,
        stage: "Analysis & Trade-offs",
        question: "Explain the Liskov Substitution Principle (LSP) from SOLID, and give an example of a classic violation.",
        hint: "Think about subtypes honoring parent contracts—like Square inheriting from Rectangle.",
        concepts: [
          {
            label: "Subtypes must be substitutable for base types without breaking correctness",
            weight: 50,
            patterns: ["substitut", "base", "parent", "break", "contract", "invariant", "expect"]
          },
          {
            label: "Concrete violation example (e.g., Square/Rectangle or Bird/Penguin)",
            weight: 50,
            patterns: ["square", "rectangle", "bird", "penguin", "ostrich", "throw", "unsupported"]
          }
        ],
        modelAnswer: "LSP states that objects of a subtype must be substitutable for objects of the base type without altering the correctness or expected behavior of the program. A classic violation is making `Square` inherit from `Rectangle`: callers expect `rect.setWidth(5); rect.setHeight(4)` to yield area 20, whereas a `Square` overriding both dimensions breaks that postcondition.",
        followUp: {
          high: "Classic definition and a textbook violation example—concise and convincing.",
          mid: "Good definition; pairing it with a concrete violation like Square/Rectangle shows you truly understand it.",
          low: "LSP means a subclass must honor the behavioral contract of its parent (e.g., Square shouldn't break Rectangle's width/height independence)."
        }
      },
      {
        level: 4,
        stage: "Edge Cases & Pitfalls",
        question: "What is the Diamond Problem in multiple inheritance, and how do modern languages like Java or C++ resolve it?",
        hint: "Think about class D inheriting from B and C, both inheriting from A—and interfaces/virtual inheritance.",
        concepts: [
          {
            label: "Ambiguity when two parent classes inherit from the same grandparent",
            weight: 45,
            patterns: ["ambig", "two", "both", "grandparent", "common", "diamond", "which"]
          },
          {
            label: "C++ virtual inheritance / explicit scope resolution",
            weight: 27.5,
            patterns: ["virtual", "c++", "scope", "::"]
          },
          {
            label: "Java/C# single class inheritance + interfaces (override conflict)",
            weight: 27.5,
            patterns: ["java", "interface", "single inheritance", "default", "override", "c3"]
          }
        ],
        modelAnswer: "The Diamond Problem occurs when class D inherits from B and C, both of which inherit from A, creating ambiguity over which version of A's state or methods D inherits. C++ resolves duplicate base state using `virtual` inheritance. Java and C# avoid state diamonds by allowing only single class inheritance and requiring explicit overrides if two interfaces provide conflicting `default` methods.",
        followUp: {
          high: "Thorough answer—covering both the state/method ambiguity and how C++ vs Java handle it.",
          mid: "You explained the diamond ambiguity well; adding how languages solve it (virtual inheritance or interfaces) completes it.",
          low: "Remember the shape: A → B & C → D. State/method ambiguity is solved via `virtual` inheritance (C++) or interfaces (Java)."
        }
      },
      {
        level: 5,
        stage: "Synthesis & Application",
        question: "You are building a payment checkout service that must support Credit Card, UPI, and Crypto today, and add Apple Pay next quarter without modifying existing checkout logic. Which design pattern would you apply and how?",
        hint: "Think about encapsulating interchangeable algorithms behind a common interface (Strategy Pattern + Factory/DI).",
        concepts: [
          {
            label: "Strategy Pattern (common PaymentStrategy interface)",
            weight: 45,
            patterns: ["strategy", "interface", "polymorphi"]
          },
          {
            label: "Open/Closed Principle (open for extension, closed for modification)",
            weight: 30,
            patterns: ["open/closed", "open-closed", "ocp", "without modifying", "exten"]
          },
          {
            label: "Factory / Dependency Injection to select implementation",
            weight: 25,
            patterns: ["factory", "inject", "di", "registry", "map", "select"]
          }
        ],
        modelAnswer: "I would apply the Strategy Pattern. Define a `PaymentStrategy` interface with a `pay(amount)` method, and implement `CreditCardStrategy`, `UpiStrategy`, and `CryptoStrategy`. The checkout service depends only on the `PaymentStrategy` abstraction (via Dependency Injection or a Factory/registry). Adding Apple Pay simply means adding a new class without touching checkout logic—satisfying the Open/Closed Principle.",
        followUp: {
          high: "Spot-on architecture—Strategy + DI/Factory + Open/Closed Principle is the exact textbook solution.",
          mid: "Good use of interfaces/Strategy; tying it to the Open/Closed Principle and a Factory/DI selection mechanism rounds it out.",
          low: "Use the Strategy Pattern: define a `PaymentStrategy` interface so new payment methods plug in without editing checkout code."
        }
      }
    ]
  },
  {
    id: "web",
    title: "Web Development",
    subtitle: "DOM, event loop, security, HTTP caching, and performance",
    icon: "🚀",
    estimatedMinutes: 8,
    questions: [
      {
        level: 1,
        stage: "Foundations",
        question: "Explain Event Bubbling and Event Delegation in the DOM. Why is delegation especially useful for large lists or dynamic UIs?",
        hint: "Think about events propagating upward and attaching one listener to a parent.",
        concepts: [
          {
            label: "Bubbling: events propagate from target up through ancestors",
            weight: 35,
            patterns: ["bubbl", "up", "parent", "ancestor", "propagat", "target"]
          },
          {
            label: "Delegation: single listener on parent inspects event.target",
            weight: 35,
            patterns: ["delegat", "single listener", "one listener", "event.target", "closest"]
          },
          {
            label: "Benefits: lower memory & automatic handling of dynamic elements",
            weight: 30,
            patterns: ["memory", "dynamic", "added", "fewer", "performance"]
          }
        ],
        modelAnswer: "Event bubbling means an event triggered on a child element propagates upward through its parent and ancestor elements. Event delegation leverages this by attaching a single listener to a common parent and checking `event.target` (often with `.closest()`). This saves memory by avoiding hundreds of listeners and automatically works for elements added dynamically later.",
        followUp: {
          high: "Clear and practical—mentioning `.closest()` and dynamic elements shows real frontend experience.",
          mid: "Good explanation of bubbling and delegation; highlight both memory savings and dynamically added elements.",
          low: "Tie them together: events bubble up to parents, so one parent listener can handle many existing and future child elements."
        }
      },
      {
        level: 2,
        stage: "Mechanism",
        question: "How does the JavaScript Event Loop coordinate the Call Stack, Microtask Queue, and Macrotask (Task) Queue?",
        hint: "Which queue drains completely after each macrotask before rendering or picking the next task?",
        concepts: [
          {
            label: "Call stack executes synchronous code first",
            weight: 30,
            patterns: ["call stack", "synchron", "stack", "single thread", "single-thread"]
          },
          {
            label: "Microtasks (Promises) drain completely before next macrotask",
            weight: 45,
            patterns: ["microtask", "promise", "drain", "all", "before", "queueMicrotask"]
          },
          {
            label: "Macrotasks (setTimeout, I/O, UI events) run one per tick",
            weight: 25,
            patterns: ["macrotask", "task queue", "settimeout", "render", "one"]
          }
        ],
        modelAnswer: "JavaScript runs synchronous code on the single-threaded Call Stack until it's empty. Before the Event Loop picks the next macrotask (like `setTimeout` or a click handler) or lets the browser render, it drains the entire Microtask Queue (such as Promise `.then` callbacks and `queueMicrotask`). Only after all microtasks finish does it move to the next macrotask.",
        followUp: {
          high: "Exact execution order! Emphasizing that the microtask queue drains completely before the next task is key.",
          mid: "Good overview; make sure to highlight that *all* microtasks run before the next macrotask.",
          low: "Remember the priority: Call Stack → drain ALL Microtasks (Promises) → next Macrotask (setTimeout/UI)."
        }
      },
      {
        level: 3,
        stage: "Analysis & Trade-offs",
        question: "Contrast `localStorage`, `sessionStorage`, and HTTP-only Cookies for storing authentication tokens. Which is safest against XSS, and what extra threat must it still guard against?",
        hint: "Think about JavaScript accessibility (`document.cookie` / `localStorage`) vs CSRF.",
        concepts: [
          {
            label: "localStorage/sessionStorage are readable by JS (vulnerable to XSS)",
            weight: 40,
            patterns: ["xss", "javascript", "script", "localstorage", "sessionstorage", "steal"]
          },
          {
            label: "HttpOnly cookie blocks JS access",
            weight: 35,
            patterns: ["httponly", "http-only", "http only", "cannot access", "inaccessible"]
          },
          {
            label: "Cookies require CSRF protection (SameSite / CSRF token)",
            weight: 25,
            patterns: ["csrf", "samesite", "cross-site", "token"]
          }
        ],
        modelAnswer: "`localStorage` and `sessionStorage` are accessible to any JavaScript running on the origin, so an XSS vulnerability can immediately steal tokens stored there. An `HttpOnly`, `Secure` cookie cannot be read by JavaScript, protecting the token from direct XSS exfiltration. However, cookies are sent automatically on requests, so you must pair them with `SameSite` attributes or CSRF tokens to prevent Cross-Site Request Forgery.",
        followUp: {
          high: "Security-first answer! Balancing XSS protection (`HttpOnly`) with CSRF defense (`SameSite`) is spot on.",
          mid: "Good catch on `HttpOnly` blocking XSS; don't forget to mention CSRF protection for cookies.",
          low: "Remember: JS storage = exposed to XSS; `HttpOnly` cookies = hidden from JS, but need `SameSite`/CSRF protection."
        }
      },
      {
        level: 4,
        stage: "Edge Cases & Pitfalls",
        question: "What causes a CORS preflight `OPTIONS` request, and why does adding a custom header like `X-Auth-Token` trigger it?",
        hint: "Think about 'simple requests' vs non-simple headers/methods, and browser same-origin enforcement.",
        concepts: [
          {
            label: "Browser enforces Same-Origin Policy on cross-origin requests",
            weight: 30,
            patterns: ["same-origin", "same origin", "cross-origin", "browser", "origin"]
          },
          {
            label: "Non-simple methods/headers trigger OPTIONS preflight",
            weight: 40,
            patterns: ["options", "preflight", "simple", "custom header", "content-type", "put", "delete"]
          },
          {
            label: "Server must approve via Access-Control-Allow-* headers",
            weight: 30,
            patterns: ["access-control-allow", "allow-headers", "allow-origin", "allow-methods"]
          }
        ],
        modelAnswer: "Browsers enforce the Same-Origin Policy. When a cross-origin request goes beyond a 'simple request' (for instance, using PUT/DELETE, `application/json`, or a custom header like `X-Auth-Token`), the browser automatically sends a preflight `OPTIONS` request first. The server must respond with `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers` before the actual request is sent.",
        followUp: {
          high: "Accurate and thorough—explaining simple requests vs custom-header preflights and `Access-Control-Allow-*` headers.",
          mid: "Good explanation of `OPTIONS`; be sure to mention the `Access-Control-Allow-Headers` response requirement.",
          low: "Custom headers make a request 'non-simple', prompting the browser to send an `OPTIONS` preflight for server permission."
        }
      },
      {
        level: 5,
        stage: "Synthesis & Application",
        question: "A content-heavy web app has a slow Largest Contentful Paint (LCP) of 4.8 seconds. Name three concrete, high-impact optimizations you would apply to bring LCP under 2.5 seconds.",
        hint: "Consider the hero image/resource discovery, render-blocking CSS/JS, and caching/CDN.",
        concepts: [
          {
            label: "Prioritize LCP image (preload / fetchpriority='high' / avoid lazy-loading)",
            weight: 35,
            patterns: ["preload", "fetchpriority", "lazy", "hero", "avif", "webp", "compress", "size"]
          },
          {
            label: "Eliminate render-blocking CSS/JS (defer, critical CSS)",
            weight: 35,
            patterns: ["render-blocking", "render blocking", "defer", "async", "critical css", "inline"]
          },
          {
            label: "Reduce TTFB via CDN / caching / compression",
            weight: 30,
            patterns: ["ttfb", "cdn", "cache", "gzip", "brotli", "server"]
          }
        ],
        modelAnswer: "To cut LCP under 2.5s: 1) Optimize and prioritize the LCP resource—serve modern formats (AVIF/WebP), avoid `loading='lazy'` on the hero image, and add `fetchpriority='high'` or `<link rel='preload'>`. 2) Eliminate render-blocking resources by deferring non-critical JS (`defer`) and inlining critical CSS. 3) Lower TTFB by serving static assets and HTML from a CDN with Brotli compression and proper cache headers.",
        followUp: {
          high: "Actionable and metric-driven—covering resource priority, render-blocking elimination, and TTFB/CDN.",
          mid: "Solid performance tips; tying each fix directly to how it speeds up the LCP element makes it stronger.",
          low: "Think of LCP in three parts: fast server response (TTFB/CDN), unblocked rendering (defer JS/critical CSS), and prioritized hero asset."
        }
      }
    ]
  }
];
