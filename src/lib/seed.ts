import { db, IProduct, IBlog } from "./db";

export const seedProducts: Omit<IProduct, "_id">[] = [
  // 1. Antibiotics (6 items)
  {
    name: "Avomox-CV 625",
    description: "Amoxycillin and Potassium Clavulanate Tablets IP. Broad spectrum antibiotic used to treat bacterial infections of the lungs, urinary tract, and skin.",
    price: 185.0,
    minOrderQty: 100,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avo-Cip 500",
    description: "Ciprofloxacin Tablets IP 500mg. Highly effective fluoroquinolone antibiotic used for treating severe bacterial infections.",
    price: 85.0,
    minOrderQty: 200,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avo-Azith 500",
    description: "Azithromycin Tablets IP 500mg. Single-daily dose macrolide antibiotic ideal for respiratory tract, ear, nose, and throat infections.",
    price: 120.0,
    minOrderQty: 150,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avopod-200 DT",
    description: "Cefpodoxime Proxetil Dispersible Tablets 200mg. Third-generation cephalosporin for respiratory tract and urinary tract infections.",
    price: 210.0,
    minOrderQty: 100,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avoclav 375 Duo",
    description: "Amoxycillin 250mg & Potassium Clavulanate 125mg Tablets. Used for pediatric and mild-to-moderate adult infections.",
    price: 140.0,
    minOrderQty: 120,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avoflox-OZ",
    description: "Ofloxacin and Ornidazole Tablets. Combined antibacterial and antiprotozoal drug for gastrointestinal and urinary tract infections.",
    price: 110.0,
    minOrderQty: 150,
    category: "Antibiotics",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
  },

  // 2. Pain Relief (6 items)
  {
    name: "Avospas-D",
    description: "Drotaverine HCl and Mefenamic Acid Tablets. Provides rapid relief from spasmodic pain, abdominal cramps, and menstrual pain.",
    price: 95.0,
    minOrderQty: 150,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avo-Ace MR",
    description: "Aceclofenac, Paracetamol and Chlorzoxazone Tablets. Triple combination for relieving muscular spasm, body ache, and back pain.",
    price: 120.0,
    minOrderQty: 200,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avonac-SP",
    description: "Aceclofenac 100mg, Paracetamol 325mg & Serratiopeptidase 15mg Tablets. Used to reduce swelling, inflammatory pain, and bone joint pain.",
    price: 135.0,
    minOrderQty: 100,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avomol-650 Duo",
    description: "Paracetamol Tablets IP 650mg. Fast-acting antipyretic and analgesic for fever, headache, and body discomfort.",
    price: 32.0,
    minOrderQty: 500,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avonim Plus",
    description: "Nimesulide and Paracetamol Tablets. Effective acute inflammatory pain reliever and fast fever reduction formula.",
    price: 78.0,
    minOrderQty: 250,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avotram-P",
    description: "Tramadol Hydrochloride and Paracetamol Tablets. For moderate to severe pain conditions requiring dual-mechanism analgesic relief.",
    price: 165.0,
    minOrderQty: 100,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&auto=format&fit=crop&q=80",
  },

  // 3. Vitamins & Supplements (6 items)
  {
    name: "Avovit-Multivitamin",
    description: "Multivitamins, Multiminerals & Antioxidants Tablets. Premium daily health booster to improve immunity, strength, and cellular vitality.",
    price: 115.0,
    minOrderQty: 200,
    category: "Vitamins & Supplements",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avocal-D3 Max",
    description: "Calcium Carbonate, Vitamin D3, and Zinc Tablets. Promotes bone density, joint flexibility, and healthy calcium absorption levels.",
    price: 98.0,
    minOrderQty: 150,
    category: "Vitamins & Supplements",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avogard-C 500 Chewable",
    description: "Vitamin C (Ascorbic Acid) and Zinc Chewable Tablets. Supports skin health, strong cellular immunity, and natural wound healing.",
    price: 65.0,
    minOrderQty: 300,
    category: "Vitamins & Supplements",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avobion-Active",
    description: "Methylcobalamin, Alpha Lipoic Acid & Pyridoxine Tablets. High-strength B12 formula for neurological health and energy metabolism.",
    price: 195.0,
    minOrderQty: 100,
    category: "Vitamins & Supplements",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avofer-XT",
    description: "Ferrous Ascorbate and Folic Acid Tablets. High-absorption iron supplement designed to treat anemia and boost blood oxygenation.",
    price: 130.0,
    minOrderQty: 150,
    category: "Vitamins & Supplements",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avovit-G Ginseng",
    description: "Ginseng Extract, Lycopene, Minerals, and Essential Amino Acids Tablets. Revitalizes physical energy, counters daily fatigue and stress.",
    price: 175.0,
    minOrderQty: 120,
    category: "Vitamins & Supplements",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=600&auto=format&fit=crop&q=80",
  },

  // 4. Gastro Care (6 items)
  {
    name: "Avopraz-DSR",
    description: "Pantoprazole Sodium and Domperidone Sustained-Release Capsules. Controls acid reflux, heartburn, GERD, and associated nausea.",
    price: 145.0,
    minOrderQty: 150,
    category: "Gastro Care",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avorab-DSR",
    description: "Rabeprazole Sodium and Domperidone Sustained Release Capsules. Fast relief from acidity, gastric discomfort, bloating, and stomach pain.",
    price: 160.0,
    minOrderQty: 100,
    category: "Gastro Care",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avocid-O Chewable",
    description: "Magaldrate and Simethicone Mint Flavor Antacid Tablets. Neutralizes excess stomach acid immediately and relieves trapped bloating gas.",
    price: 70.0,
    minOrderQty: 200,
    category: "Gastro Care",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avospas-20",
    description: "Dicyclomine Hydrochloride 20mg Tablets. Direct anti-spasmodic for muscle relaxation in irritable bowel syndrome and gut colic.",
    price: 45.0,
    minOrderQty: 250,
    category: "Gastro Care",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avomax-L",
    description: "Pantoprazole and Levosulpiride Sustained Release Tablets. Treats persistent dyspepsia, irritable bowel, and chronic gastroparesis.",
    price: 220.0,
    minOrderQty: 100,
    category: "Gastro Care",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avo-Probiotic Gut",
    description: "Prebiotic & Probiotic (Lactobacillus acidophilus etc.) Capsules. Restores intestinal microflora balance after antibiotic treatments.",
    price: 125.0,
    minOrderQty: 150,
    category: "Gastro Care",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80",
  },

  // 5. Diabetic Care (6 items)
  {
    name: "Avomet-G1",
    description: "Glimepiride 1mg and Metformin Hydrochloride Prolonged-Release Tablets IP. Indicated for controlling blood glucose in Type-2 Diabetes.",
    price: 95.0,
    minOrderQty: 200,
    category: "Diabetic Care",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avomet-G2 Forte",
    description: "Glimepiride 2mg & Metformin Hydrochloride 1000mg Prolonged Release Tablets. High strength formula for balanced blood sugar control.",
    price: 135.0,
    minOrderQty: 150,
    category: "Diabetic Care",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avoglipt-S 100",
    description: "Sitagliptin Phosphate Tablets IP 100mg. Advanced DPP-4 inhibitor that boosts insulin secretion post meals naturally.",
    price: 245.0,
    minOrderQty: 100,
    category: "Diabetic Care",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avoglipt-V 50/500",
    description: "Vildagliptin and Metformin HCl Tablets. Dual-action formulation that targets multiple pathways to regulate blood sugar levels.",
    price: 190.0,
    minOrderQty: 120,
    category: "Diabetic Care",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avodapa-10",
    description: "Dapagliflozin Propanediol Tablets IP 10mg. High-efficacy SGLT2 inhibitor that eliminates excess blood glucose through the renal system.",
    price: 260.0,
    minOrderQty: 100,
    category: "Diabetic Care",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Avodapa-M 10/1000",
    description: "Dapagliflozin 10mg and Metformin 1000mg Prolonged Release Tablets. Complete daily oral glycemic therapy combination.",
    price: 295.0,
    minOrderQty: 100,
    category: "Diabetic Care",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
  },
];

export const seedBlogs: Omit<IBlog, "_id">[] = [
  {
    title: "Understanding Antibiotic Resistance: Guidelines for Wholesale Partners",
    slug: "understanding-antibiotic-resistance-guidelines",
    summary: "A comprehensive look at antibiotic stewardship, proper wholesale handling, and how pharmaceutical distributors play a critical role in preserving drug efficacy.",
    content: `
# Understanding Antibiotic Resistance: Guidelines for Wholesale Partners

Antibiotic resistance is one of the most critical threats to global health, food security, and development today. As a leading pharmaceutical wholesale provider, **AVON REMEDIES PRIVATE LIMITED** is committed to upholding quality, compliance, and clinical awareness across our entire distribution network.

## The Role of Distributors in Antibiotic Stewardship

Pharmaceutical wholesale distributors are more than just a bridge in the supply chain; they act as gatekeepers of quality medicine. Ensuring that antibiotics are distributed safely, stored properly, and handled according to regulations helps mitigate the spread of sub-potent medications, which directly fuel resistance.

### 1. Temperature Control & Quality Maintenance
Many antibiotics are highly sensitive to thermal fluctuations. Failure in cold chain logistics or humidity management can cause active ingredients to degrade. When patients receive degraded or low-potency antibiotics, it fails to eliminate the pathogens fully, encouraging the surviving bacteria to develop resistance mechanisms.
* **Storage Standard:** AVON REMEDIES maintains fully monitored HVAC controlled warehouse facilities.
* **Transit Rule:** Express distribution under optimal conditions.

### 2. Preventing Counterfeits
Counterfeit or low-grade medicines often contain incorrect dosages of active pharmaceutical ingredients (APIs). AVON REMEDIES runs strict quality audits of all incoming batches.

---

## Action Plan for Dealers and Retailers

To prevent the misuse of antibiotics and promote responsible usage, our retail partners should observe the following guidelines:

1. **Prescription Control:** Never dispense Schedule H1 or restricted antibiotics without a valid prescription from a registered medical practitioner.
2. **Patient Counseling:** Remind buyers about completing the full course of prescribed antibiotics, even if they feel better midway.
3. **Batch Records:** Maintain detailed batch records for clear tracebacks in case of recalls.

By working together, we can protect global health and keep our anti-infectives effective for generations to come.
    `,
    category: "Healthcare & Stewardship",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80",
    date: "June 05, 2026",
    author: "Dr. R. K. Sharma, Lead Quality Advisor",
  },
  {
    title: "The Growing Importance of Nutraceuticals in Modern Preventive Care",
    slug: "growing-importance-of-nutraceuticals",
    summary: "Explore why vitamins, minerals, and functional dietary supplements are experiencing rapid market demand and how distributors can tap into this healthcare shift.",
    content: `
# The Growing Importance of Nutraceuticals in Modern Preventive Care

In recent years, global healthcare has witnessed a massive paradigm shift from curative care to preventive health. Consumers are increasingly focusing on wellness, immunity, and chronic disease prevention, driving unprecedented demand for **Nutraceuticals**.

## What is Driving the Nutraceutical Boom?

Modern lifestyles, high stress levels, and nutritional gaps in daily diets are the key drivers behind the consumption of dietary supplements. 

### Key Categories in High Demand:
1. **Immune System Boosters:** Vitamin C, Vitamin D3, Zinc, and herbal extracts.
2. **Neurological Health:** Methylcobalamin, folic acid, and antioxidant capsules.
3. **Bone and Joint Support:** Calcium, glucosamine, and magnesium combinations.

At AVON REMEDIES, our dedicated **Nutraceutical Division** focuses on manufacturing and distributing highly bioavailable, safe, and premium-quality dietary supplements.

---

## Strategic Opportunities for Distributors

For pharmaceutical wholesale distributors and dealers, investing in a robust nutraceutical inventory offers several benefits:

* **High Growth Margin:** The dietary supplement market is growing at a compound annual rate (CAGR) of over 8.5% in India.
* **Customer Retention:** Supplements are usually consumed continuously over long durations, leading to recurring order pipelines.
* **Low Prescription Barriers:** Many vitamins and mineral tablets are classified as OTC (Over-The-Counter) products, making marketing and distribution simpler compared to restricted antibiotics.

## Quality Standards at AVON REMEDIES

Our nutraceutical products are processed under GMP certified conditions, ensuring that what's on the label is exactly what is inside the tablet. We utilize premium APIs to ensure patient efficacy and absolute satisfaction.
    `,
    category: "Nutraceuticals",
    image: "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf4?w=800&auto=format&fit=crop&q=80",
    date: "May 28, 2026",
    author: "Ms. Anita Desai, Product Head",
  },
  {
    title: "Best Practices in Pharma Warehousing and Logistics Management",
    slug: "pharma-warehousing-and-logistics-management",
    summary: "An inside look at how AVON REMEDIES achieves optimal storage safety, maintains temperature logs, and processes high-volume shipments with zero quality decay.",
    content: `
# Best Practices in Pharma Warehousing and Logistics Management

Pharmaceutical logistics is one of the most highly regulated supply chain fields in the world. Since medicines directly impact human health, maintaining their therapeutic stability from the manufacturing floor to the client's hands is non-negotiable.

## Core Pillars of Premium Warehousing

At AVON REMEDIES PRIVATE LIMITED, our state-of-the-art storage warehouse utilizes advanced technology to protect the chemical integrity of our wholesale supplies.

### 1. Zoned HVAC Climate Controls
Different pharmaceutical products require different storage climates:
* **Cold Storage (2°C to 8°C):** For vaccines, biologicals, and certain liquid injections.
* **Cool Storage (8°C to 15°C):** For specific soft gelcaps and antibiotics.
* **Ambient Storage (15°C to 25°C):** For standard tablets, pain relievers, and surgical products.

Our facility uses fully automated climate logging systems that alert the quality management team of any deviations.

### 2. First-In, First-Out (FIFO) & FEFO
To guarantee fresh shelf-lives for our clients, our inventory operates strictly on a **First-Expiry, First-Out (FEFO)** scheduling model. This is critical in wholesale management to prevent slow-moving stock from nearing expiry before delivery.

---

## Logistics and Packaging Rigor

Quality preservation extends to transportation. When packing bulk medicine shipments:
* **Protective Cushioning:** Prevents structural cracks in tablet blister packs.
* **Moisture Barries:** Silica desiccant inserts protect cardboard outers during humid seasonal monsoons.
* **Certified Freight Partners:** We only collaborate with logistics providers who understand the sensitive nature of pharmaceutical consignments.

Through these rigorous protocols, AVON REMEDIES ensures that every shipment arrives on time and in perfect therapeutic condition.
    `,
    category: "Logistics & Quality",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&auto=format&fit=crop&q=80",
    date: "May 15, 2026",
    author: "Mr. Sandeep Mehta, Logistics Director",
  },
];

export async function ensureSeeded() {
  try {
    const products = await db.getProducts();
    if (products.length === 0) {
      console.log("Seeding database with products...");
      for (const p of seedProducts) {
        await db.createProduct(p);
      }
    }

    const blogs = await db.getBlogs();
    if (blogs.length === 0) {
      console.log("Seeding database with blog articles...");
      for (const b of seedBlogs) {
        await db.createBlog(b);
      }
    }
  } catch (err) {
    console.error("Seeding error:", err);
  }
}
