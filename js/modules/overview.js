import { beraknaPengarKvar } from "./budget.js";
/**
 * Renderar den ekonomiska översikten med inkomster,
 * utgifter, pengar kvar och utgifter per kategori.
 *
 * @param {number} income - Totala inkomster.
 * @param {number} expenses - Totala utgifter.
 * @param {Array<{name: string, amount: number}>} categories
 * - Lista över utgifter per kategori.
 */
export function renderOverview(income = 0, expenses = 0, categories = []) {
    const remaining = beraknaPengarKvar(income, expenses);
    const container = document.getElementById("overview-content");

    container.innerHTML = `
        <div class="overview__cards">

            <article class="overview__card">
                <h2>Inkomster</h2>
            <p>${income.toLocaleString("sv-SE")} kr</p>
            </article>

            <article class="overview__card">
                <h2>Utgifter</h2>
               <p>${expenses.toLocaleString("sv-SE")} kr</p>
            </article>

            <article class="overview__card">
                <h2>Pengar kvar</h2>
              <p>${remaining.toLocaleString("sv-SE")} kr</p>
            </article>

                </div>

        <section class="overview__categories">
            <h2>Utgifter per kategori</h2>

            <ul class="overview__list"></ul>

            <p class="overview__empty">
                Inga utgifter registrerade ännu.
            </p>
                    </section>
    `;
        
            const list = container.querySelector(".overview__list");
    const emptyMessage = container.querySelector(".overview__empty");

    emptyMessage.hidden = categories.length > 0;
    list.hidden = categories.length === 0;

    for (const category of categories) {
        const item = document.createElement("li");

        item.textContent = `${category.name}: ${category.amount.toLocaleString("sv-SE")} kr`;

        list.appendChild(item);
    } 
         }