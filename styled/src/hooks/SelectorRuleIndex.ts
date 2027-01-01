import { Rule } from "../Typse";

type SelectorRuleCandidate = {
    ruleIndex: number;
    selectorIndices: number[];
};

type SelectorIndex = {
    byTerminalType: Map<string, Map<number, number[]>>;
    wildcardCandidates: Map<number, number[]>;
};

const selectorIndexes = new WeakMap<Rule[], SelectorIndex>();

function getSelectorIndex(rules: Rule[]): SelectorIndex {
    const cached = selectorIndexes.get(rules);
    if (cached) return cached;

    const index: SelectorIndex = {
        byTerminalType: new Map(),
        wildcardCandidates: new Map(),
    };

    const addCandidate = (bucket: Map<number, number[]>, ruleIndex: number, selectorIndex: number) => {
        let selectorIndices = bucket.get(ruleIndex);
        if (!selectorIndices) {
            selectorIndices = [];
            bucket.set(ruleIndex, selectorIndices);
        }
        selectorIndices.push(selectorIndex);
    };

    for (let ruleIndex = 0; ruleIndex < rules.length; ruleIndex++) {
        const selectors = rules[ruleIndex].parsedSelector;
        for (let selectorIndex = 0; selectorIndex < selectors.length; selectorIndex++) {
            const lastPart = selectors[selectorIndex][selectors[selectorIndex].length - 1];

            if (!lastPart || lastPart.type === "*") {
                addCandidate(index.wildcardCandidates, ruleIndex, selectorIndex);
                continue;
            }

            let candidatesByRule = index.byTerminalType.get(lastPart.type);
            if (!candidatesByRule) {
                candidatesByRule = new Map();
                index.byTerminalType.set(lastPart.type, candidatesByRule);
            }
            addCandidate(candidatesByRule, ruleIndex, selectorIndex);
        }
    }

    selectorIndexes.set(rules, index);
    return index;
}

export function getSelectorRuleCandidates(rules: Rule[], nodeTypes: string[]): SelectorRuleCandidate[] {
    const index = getSelectorIndex(rules);
    const selectorIndicesByRule = new Map<number, Set<number>>();

    const addRuleCandidates = (candidatesByRule: Map<number, number[]> | undefined) => {
        if (!candidatesByRule) return;
        for (const [ruleIndex, selectorIndices] of candidatesByRule) {
            let selectedIndices = selectorIndicesByRule.get(ruleIndex);
            if (!selectedIndices) {
                selectedIndices = new Set();
                selectorIndicesByRule.set(ruleIndex, selectedIndices);
            }
            selectorIndices.forEach(selectorIndex => selectedIndices.add(selectorIndex));
        }
    };

    addRuleCandidates(index.wildcardCandidates);
    for (const nodeType of new Set(nodeTypes)) {
        addRuleCandidates(index.byTerminalType.get(nodeType));
    }

    return Array.from(selectorIndicesByRule, ([ruleIndex, selectorIndices]) => ({
        ruleIndex,
        selectorIndices: Array.from(selectorIndices).sort((left, right) => left - right),
    })).sort((left, right) => left.ruleIndex - right.ruleIndex);
}
