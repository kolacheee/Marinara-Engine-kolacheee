// What a guided builder's steps and choices may ask of each other. Apart from the ruleset schema, whose browser chunk is
// at its size limit.
import type {
  RulesetBuilderChoice,
  RulesetBuilderRatingTarget,
  RulesetBuilderStep,
  RulesetBuilderTrainedChoice,
  RulesetCatalogEntry,
  RulesetCatalogGrants,
  RulesetDefinition,
  RulesetRefReadsSheet,
  RulesetValueRef,
} from "./ruleset.schema.js";

/** The most stacked copies (1.871) one entry's grants give, counting the copies those copies give. */
export const RULESET_BUILDER_STACKED_COPIES_MAX = 64;

/** Stable keys also separate a skill's tier from its numeric bonus. */
export function rulesetBuilderRatingKey(target: RulesetBuilderRatingTarget): string {
  const [kind, id] = Object.entries(target)[0]!;
  return `${kind}/${id}`;
}

/** Forward-only choice references and sheet reads keep a change from enabling its own prerequisite.
 * Catalog files are checked with their entries substituted; unknown later files are conservative. */
export function builderChoicesIssues(
  definition: RulesetDefinition,
  add: (path: (string | number)[], message: string) => void,
  refReadsSheet: RulesetRefReadsSheet,
): void {
  const steps = definition.sheet.builder?.steps ?? [];
  // A free grant can deactivate paid dots across a group's shared budget, including earlier stages.
  const ratingGroups = steps.flatMap((step) => (step.kind === "allocate" ? step.groups : []));
  const ratingPeers = new Map<string, RulesetBuilderRatingTarget[]>();
  const freeRatingTargets = (target: RulesetBuilderRatingTarget): RulesetBuilderRatingTarget[] => {
    const key = rulesetBuilderRatingKey(target);
    const cached = ratingPeers.get(key);
    if (cached) return cached;
    const found = new Map([[key, target]]);
    let size = 0;
    while (size !== found.size) {
      size = found.size;
      for (const group of ratingGroups) {
        if (group.targets.some((target) => found.has(rulesetBuilderRatingKey(target))))
          for (const target of group.targets) found.set(rulesetBuilderRatingKey(target), target);
      }
    }
    const peers = [...found.values()];
    for (const key of found.keys()) ratingPeers.set(key, peers);
    return peers;
  };
  const seen = new Map<string, string>();
  // A catalog file not read in this pass may hold a choice; so may a borrowed catalog's lender, for the
  // steps that read it.
  const unreadFiles = (definition.catalogs ?? []).some((catalog) => catalog.asset && !catalog.entries);
  const lentChoice = (ref: string) => {
    const step = steps.find((each) => each.id === ref.slice(0, ref.indexOf("/")));
    if (step?.kind !== "catalog") return false;
    if (catalogById.get(step.catalog)?.from) return true;
    // Or a grant on the step's path gives entries of a borrowed catalog, whose own may not be here.
    return chained(stepOffers(step).map((entry) => ({ catalog: step.catalog, entry }))).some(({ entry }) =>
      [...(entry.grants?.entries?.add ?? []), ...(entry.grants?.entries?.choose ?? [])].some(
        (given) => given.applyGrants && !!catalogById.get(given.catalog)?.from,
      ),
    );
  };
  const catalogById = new Map((definition.catalogs ?? []).map((catalog) => [catalog.id, catalog]));
  const hasFilter = (entry: RulesetCatalogEntry, filterId: string, value: string | number) => {
    const have = entry.filters?.[filterId];
    return Array.isArray(have) ? typeof value === "string" && have.includes(value) : have === value;
  };
  // What a catalog step can offer, by its fixed `filters` and `within` (1.871): an entry it never offers
  // is never written by it. Its `upTo`, `offeredWhen` and the sheet are read at play, so not here.
  const offerable = new Map<string, RulesetCatalogEntry[]>();
  const stepOffers = (step: RulesetBuilderStep, visiting = new Set<string>()): RulesetCatalogEntry[] => {
    if (step.kind !== "catalog") return [];
    const cached = offerable.get(step.id);
    if (cached) return cached;
    const entries = catalogById.get(step.catalog)?.entries ?? [];
    const parent = step.within ? steps.find((each) => each.id === step.within!.step) : undefined;
    // `within` names an earlier step, or the ruleset is refused already: a loop offers everything, and so
    // does a parent whose entries are not all here yet (a file unread, a lender not yet borrowed from).
    const parentCatalog = parent?.kind === "catalog" ? catalogById.get(parent.catalog) : undefined;
    const parentUnread = !!parentCatalog && ((parentCatalog.asset && !parentCatalog.entries) || !!parentCatalog.from);
    const parentIds =
      parent && !parentUnread && !visiting.has(step.id)
        ? new Set(stepOffers(parent, new Set([...visiting, step.id])).map((entry) => entry.id))
        : null;
    const offered = entries.filter(
      (entry) =>
        entry.variantOf === undefined &&
        Object.entries(step.filters ?? {}).every(([filterId, value]) =>
          [value].flat().some((one) => hasFilter(entry, filterId, one)),
        ) &&
        (!parentIds ||
          [entry.filters?.[step.within!.filter]]
            .flat()
            .some((value) => typeof value === "string" && parentIds.has(value))),
    );
    offerable.set(step.id, offered);
    return offered;
  };
  // The entries a grant gives whose own grants apply (1.871), in the catalogs they come from.
  const entryIndex = new Map<string, Map<string, RulesetCatalogEntry>>();
  const entryById = (catalogId: string, id: string) => {
    let index = entryIndex.get(catalogId);
    if (!index) {
      index = new Map((catalogById.get(catalogId)?.entries ?? []).map((entry) => [entry.id, entry]));
      entryIndex.set(catalogId, index);
    }
    return index.get(id);
  };
  const givenBy = (entry: RulesetCatalogEntry): { catalog: string; entry: RulesetCatalogEntry }[] => [
    ...(entry.grants?.entries?.add ?? [])
      .filter((given) => given.applyGrants)
      .flatMap((given) =>
        given.ids.flatMap((id) => {
          const each = entryById(given.catalog, id);
          return each ? [{ catalog: given.catalog, entry: each }] : [];
        }),
      ),
    ...(entry.grants?.entries?.choose ?? [])
      .filter((choice) => choice.applyGrants)
      .flatMap((choice) => choiceCandidates(choice).map((each) => ({ catalog: choice.catalog, entry: each }))),
  ];
  const choiceCandidates = (choice: NonNullable<NonNullable<RulesetCatalogGrants["entries"]>["choose"]>[number]) =>
    (catalogById.get(choice.catalog)?.entries ?? []).filter(
      (each) =>
        (each.rows?.length ?? 0) > 0 &&
        each.variantOf === undefined &&
        Object.entries(choice.filters ?? {}).every(([filterId, value]) => hasFilter(each, filterId, value)) &&
        (!choice.ids || choice.ids.includes(each.id)),
    );
  // An entry and every entry its grants give in turn, each once.
  const chained = (
    entries: readonly { catalog: string; entry: RulesetCatalogEntry }[],
  ): { catalog: string; entry: RulesetCatalogEntry }[] => {
    const found = new Map(entries.map((each) => [`${each.catalog}/${each.entry.id}`, each]));
    const queue = [...entries];
    while (queue.length) {
      for (const next of givenBy(queue.shift()!.entry)) {
        const ref = `${next.catalog}/${next.entry.id}`;
        if (found.has(ref)) continue;
        found.set(ref, next);
        queue.push(next);
      }
    }
    return [...found.values()];
  };
  // The skill or save choices a `fromChoices` may name, by `source_step/choice_id`.
  const trainedChoices = new Map<string, RulesetBuilderTrainedChoice[]>();
  const noteChoice = (ref: string, choice: RulesetBuilderTrainedChoice) =>
    trainedChoices.set(ref, [...(trainedChoices.get(ref) ?? []), choice]);
  for (const step of steps) {
    if (step.kind === "trained")
      for (const choice of step.choose ?? []) if (choice.id) noteChoice(`${step.id}/${choice.id}`, choice);
    if (step.kind === "catalog")
      for (const { entry } of chained(
        (catalogById.get(step.catalog)?.entries ?? []).map((entry) => ({ catalog: step.catalog, entry })),
      ))
        for (const choice of entry.grants?.trained?.choose ?? [])
          if (choice.id) noteChoice(`${step.id}/${choice.id}`, choice);
  }
  const choiceIds = (choice: RulesetBuilderTrainedChoice) =>
    choice.onDuplicate
      ? definition.sheet[choice.what].map((entry) => entry.id)
      : (choice.from ?? definition.sheet[choice.what].map((entry) => entry.id));
  // Every entry a catalog step can offer, and every entry their grants give in turn: what a pick can reach.
  const reachable = new Set(
    steps.flatMap((step) =>
      step.kind === "catalog"
        ? chained(stepOffers(step).map((entry) => ({ catalog: step.catalog, entry }))).map((each) => each.entry)
        : [],
    ),
  );
  // A stacked copy applies its grants again each time it is given, so a loop of stacked grants would never
  // end. Any other grant in a loop gives an entry the character already has, which applies once. One walk
  // over the stacked grants finds each loop where it closes.
  const placeOf = new Map<RulesetCatalogEntry, [number, number]>();
  for (const [catalogIndex, catalog] of (definition.catalogs ?? []).entries())
    for (const [index, entry] of (catalog.entries ?? []).entries()) placeOf.set(entry, [catalogIndex, index]);
  const walked = new Map<RulesetCatalogEntry, "open" | "done">();
  const stackedFrom = (entry: RulesetCatalogEntry) =>
    (entry.grants?.entries?.add ?? []).flatMap((given, addIndex) =>
      given.stacks && given.applyGrants
        ? given.ids.flatMap((id) => {
            const next = entryById(given.catalog, id);
            return next ? [{ next, addIndex }] : [];
          })
        : [],
    );
  // One entry's grants give a stacked entry once: two declarations of it would write two copies and ask
  // its choices once.
  for (const [entry, [catalogIndex, index]] of placeOf) {
    const stackedIds = new Set<string>();
    (entry.grants?.entries?.add ?? []).forEach((given, addIndex) => {
      if (!given.stacks || !given.applyGrants) return;
      for (const id of given.ids) {
        const ref = `${given.catalog}/${id}`;
        if (stackedIds.has(ref))
          add(
            ["catalogs", catalogIndex, "entries", index, "grants", "entries", "add", addIndex, "ids"],
            `"${ref}" is given twice by stacked grants of one entry`,
          );
        stackedIds.add(ref);
      }
    });
  }
  // The stacked copies each entry gives in all, through the copies it gives: a chain that fans out is
  // bounded, since the builder applies every copy whenever the sheet changes.
  const copiesGiven = new Map<RulesetCatalogEntry, number>();
  // Walked with a stack of its own, so a long chain never runs out of call stack.
  for (const start of placeOf.keys()) {
    if (walked.has(start)) continue;
    walked.set(start, "open");
    const path = [{ entry: start, edges: stackedFrom(start), at: 0 }];
    while (path.length) {
      const top = path[path.length - 1]!;
      const edge = top.edges[top.at++];
      if (!edge) {
        walked.set(top.entry, "done");
        // Every stacked ID writes a copy. Only edges that apply grants can give further copies.
        const direct = (top.entry.grants?.entries?.add ?? []).reduce(
          (sum, given) => sum + (given.stacks ? given.ids.length : 0),
          0,
        );
        const copies = Math.min(
          RULESET_BUILDER_STACKED_COPIES_MAX + 1,
          top.edges.reduce((sum, { next }) => sum + (copiesGiven.get(next) ?? 0), direct),
        );
        copiesGiven.set(top.entry, copies);
        if (copies > RULESET_BUILDER_STACKED_COPIES_MAX) {
          const [catalogIndex, index] = placeOf.get(top.entry) ?? [-1, -1];
          add(
            ["catalogs", catalogIndex, "entries", index, "grants", "entries", "add"],
            `Stacked grants give more than ${RULESET_BUILDER_STACKED_COPIES_MAX} copies through this entry`,
          );
        }
        path.pop();
        continue;
      }
      if (walked.get(edge.next) === "open") {
        const [catalogIndex, index] = placeOf.get(top.entry) ?? [-1, -1];
        add(
          ["catalogs", catalogIndex, "entries", index, "grants", "entries", "add", edge.addIndex, "stacks"],
          "These stacked grants give back the entry that gives them, so they would never end",
        );
      } else if (!walked.has(edge.next)) {
        walked.set(edge.next, "open");
        path.push({ entry: edge.next, edges: stackedFrom(edge.next), at: 0 });
      }
    }
  }
  type Writes = Record<"abilities" | "fields" | "skills" | "saves" | "lists", Set<string>>;
  const ratingWritesInto = (writes: Writes) => (target: RulesetBuilderRatingTarget) => {
    if ("ability" in target) writes.abilities.add(target.ability);
    else if ("field" in target) writes.fields.add(target.field);
    else if ("skill" in target) writes.skills.add(target.skill);
    else if ("save" in target) writes.saves.add(target.save);
    else {
      writes.skills.add(target.bonus);
      writes.saves.add(target.bonus);
    }
  };
  // Everything a pick of `entry` may write.
  const entryWrites = (entry: RulesetCatalogEntry, writes: Writes) => {
    const ratingWrites = ratingWritesInto(writes);
    const grants = entry.grants;
    const freeRatingWrites = (target: RulesetBuilderRatingTarget) => {
      for (const peer of freeRatingTargets(target)) ratingWrites(peer);
    };
    for (const grant of grants?.ratings ?? []) freeRatingWrites(grant.target);
    for (const id of Object.keys(grants?.abilities?.add ?? {})) freeRatingWrites({ ability: id });
    for (const choice of grants?.abilities?.choose ?? [])
      for (const ability of definition.sheet.abilities)
        if ((!choice.from || choice.from.includes(ability.id)) && !choice.except?.includes(ability.id))
          freeRatingWrites({ ability: ability.id });
    for (const id of Object.keys(grants?.sets ?? {})) freeRatingWrites({ field: id });
    for (const what of ["skills", "saves"] as const)
      for (const id of grants?.trained?.[what] ?? [])
        freeRatingWrites(what === "skills" ? { skill: id } : { save: id });
    for (const choice of grants?.trained?.choose ?? [])
      for (const id of choiceIds(choice)) freeRatingWrites(choice.what === "skills" ? { skill: id } : { save: id });
    for (const ref of grants?.trained?.fromChoices ?? [])
      for (const choice of trainedChoices.get(ref) ?? [])
        for (const id of choiceIds(choice)) freeRatingWrites(choice.what === "skills" ? { skill: id } : { save: id });
    for (const row of entry.rows ?? []) writes.lists.add(row.list);
    for (const choice of [...(grants?.entries?.choose ?? []), ...(grants?.entries?.add ?? [])])
      for (const id of definition.catalogs?.find((catalog) => catalog.id === choice.catalog)?.feeds ?? [])
        writes.lists.add(id);
  };
  const changes = steps.map((step) => {
    const writes: Writes = {
      abilities: new Set<string>(),
      fields: new Set<string>(),
      skills: new Set<string>(),
      saves: new Set<string>(),
      lists: new Set<string>(),
    };
    const ratingWrites = ratingWritesInto(writes);
    if (step.kind === "spend")
      for (const offer of step.offers) {
        ratingWrites(offer.target);
        if (offer.exchange) ratingWrites(offer.exchange.from);
      }
    if (step.kind === "allocate")
      for (const group of step.groups) for (const target of group.targets) ratingWrites(target);
    if (step.kind === "abilities") for (const ability of definition.sheet.abilities) writes.abilities.add(ability.id);
    if (step.kind === "fields") for (const id of step.fields) writes.fields.add(id);
    if (step.kind === "rows" || step.kind === "mark") writes.lists.add(step.list);
    if (step.kind === "trained")
      for (const choice of step.choose ?? []) for (const id of choiceIds(choice)) writes[choice.what].add(id);
    if (step.kind === "catalog") {
      if (step.field) writes.fields.add(step.field);
      for (const { entry } of chained(stepOffers(step).map((entry) => ({ catalog: step.catalog, entry }))))
        entryWrites(entry, writes);
    }
    return writes;
  });
  // A conditional host also controls the choices displayed there, even when an earlier pick grants them.
  steps.forEach((step, hostIndex) => {
    if (!step.when) return;
    for (const catalog of definition.catalogs ?? [])
      for (const entry of catalog.entries ?? []) {
        if (step.kind === "trained" && steps.find((each) => each.kind === "trained") === step) {
          for (const choice of entry.grants?.trained?.choose ?? [])
            for (const id of choiceIds(choice)) changes[hostIndex]![choice.what].add(id);
          // What a later grant raises is what the choices shown here hold (1.871).
          for (const ref of reachable.has(entry) ? (entry.grants?.trained?.fromChoices ?? []) : [])
            for (const choice of trainedChoices.get(ref) ?? [])
              for (const id of choiceIds(choice)) changes[hostIndex]![choice.what].add(id);
        }
        if (
          step.kind === "choices" &&
          steps.find((each) => each.kind === "choices" && each.catalog === step.catalog) === step
        )
          for (const choice of entry.grants?.entries?.choose ?? [])
            if (choice.catalog === step.catalog) {
              for (const id of definition.catalogs?.find((each) => each.id === choice.catalog)?.feeds ?? [])
                changes[hostIndex]!.lists.add(id);
              // Chosen here, an entry whose grants apply writes all it grants (1.871).
              if (choice.applyGrants && reachable.has(entry))
                for (const given of chained(
                  choiceCandidates(choice).map((each) => ({ catalog: choice.catalog, entry: each })),
                ))
                  entryWrites(given.entry, changes[hostIndex]!);
            }
      }
  });
  steps.forEach((step, index) => {
    const path = ["sheet", "builder", "steps", index];
    const checkRead = (ref: RulesetValueRef | undefined, at: (string | number)[], choiceCount = false) => {
      if (!ref) return;
      const reads = refReadsSheet(definition, ref);
      for (const what of ["skills", "saves"] as const)
        for (const id of reads[what]) {
          const cap = definition.sheet[what].find((entry) => entry.id === id)?.cap;
          if (cap) refReadsSheet(definition, cap, reads);
        }
      if ((reads.skills.size || reads.saves.size) && definition.resolution.proficiency?.bonus)
        refReadsSheet(definition, definition.resolution.proficiency.bonus, reads);
      // Step conditions are declared in the definition and checked again with each catalog file.
      // A count inside a catalog file cannot inspect another later file's writes.
      if (
        choiceCount &&
        Object.values(reads).some((ids) => ids.size > 0) &&
        steps
          .slice(index)
          .some(
            (step) =>
              step.kind === "catalog" &&
              definition.catalogs?.some(
                (catalog) => catalog.id === step.catalog && ((catalog.asset && !catalog.entries) || catalog.from),
              ),
          )
      ) {
        add(at, "A choice count can't depend on catalog files that are read later");
      }
      for (const writes of changes.slice(index)) {
        for (const key of Object.keys(reads) as (keyof typeof reads)[])
          if ([...reads[key]].some((id) => writes[key].has(id))) {
            add(at, "Builder conditions and counts may only read values changed by earlier steps");
            return;
          }
      }
    };
    if (step.kind === "spend") {
      const checkSpendRead = (ref: RulesetValueRef | undefined, at: (string | number)[]) => {
        checkRead(ref, at, true);
        if (!ref) return;
        const reads = refReadsSheet(definition, ref);
        for (const what of ["skills", "saves"] as const)
          for (const id of reads[what]) {
            const cap = definition.sheet[what].find((entry) => entry.id === id)?.cap;
            if (cap) refReadsSheet(definition, cap, reads);
          }
        if ((reads.skills.size || reads.saves.size) && definition.resolution.proficiency?.bonus)
          refReadsSheet(definition, definition.resolution.proficiency.bonus, reads);
        steps.forEach((other, otherIndex) => {
          if (other.kind !== "spend") return;
          for (const key of Object.keys(reads) as (keyof typeof reads)[])
            if ([...reads[key]].some((id) => changes[otherIndex]![key].has(id)))
              add(at, "Spending budgets and conditions can't read purchased targets");
        });
      };
      checkSpendRead(definition.sheet.builder?.pools?.find((pool) => pool.id === step.pool)?.budget, [...path, "pool"]);
      checkSpendRead(step.when, [...path, "when"]);
      step.offers.forEach((offer, offerIndex) => {
        offer.overrides?.forEach((override, overrideIndex) =>
          checkSpendRead(override.when, [...path, "offers", offerIndex, "overrides", overrideIndex, "when"]),
        );
        for (const key of ["when", "minFrom", "maxFrom"] as const)
          checkSpendRead(offer[key], [...path, "offers", offerIndex, key]);
      });
    }
    checkRead(step.when, [...path, "when"]);
    if (step.kind === "allocate")
      step.groups.forEach((group, groupIndex) => {
        for (const key of ["base", "min", "max", "budget"] as const) {
          const ref = group[key];
          if (typeof ref === "object") checkRead(ref, [...path, "groups", groupIndex, key], true);
        }
      });
    // requiredWhen only changes a badge, so it cannot cause a grant cycle.
    if (step.kind === "catalog" && (step.quotas || step.distinctBy || step.quotaBelow))
      checkRead(step.countFrom, [...path, "countFrom"]);
    const groups: {
      choices: (RulesetBuilderChoice & { what?: string; catalog?: string })[];
      kind: string;
      path: (string | number)[];
    }[] = [];
    if (step.kind === "trained")
      groups.push({ choices: step.choose ?? [], kind: "trained", path: [...path, "choose"] });
    if (step.kind === "catalog") {
      const catalogIndex = definition.catalogs?.findIndex((catalog) => catalog.id === step.catalog) ?? -1;
      const catalog = definition.catalogs?.[catalogIndex];
      if (steps.some((step) => step.kind === "allocate")) {
        checkRead(step.countFrom, [...path, "countFrom"], true);
        checkRead(step.upTo?.value, [...path, "upTo", "value"], true);
      }
      for (const [entryIndex, entry] of (catalog?.entries ?? []).entries()) {
        if (entry.grants?.ratings || steps.some((step) => step.kind === "allocate"))
          checkRead(entry.offeredWhen, ["catalogs", catalogIndex, "entries", entryIndex, "offeredWhen"], true);
        for (const kind of ["abilities", "trained", "entries"] as const) {
          groups.push({
            choices: entry.grants?.[kind]?.choose ?? [],
            kind,
            path: ["catalogs", catalogIndex, "entries", entryIndex, "grants", kind, "choose"],
          });
        }
      }
      // An entry a grant gives whose own grants apply (1.871) offers its choices under this step too.
      const own = new Set((catalog?.entries ?? []).map((entry) => `${step.catalog}/${entry.id}`));
      for (const given of chained(stepOffers(step).map((entry) => ({ catalog: step.catalog, entry })))) {
        if (own.has(`${given.catalog}/${given.entry.id}`)) continue;
        const givenCatalog = definition.catalogs?.findIndex((each) => each.id === given.catalog) ?? -1;
        const givenIndex = definition.catalogs?.[givenCatalog]?.entries?.indexOf(given.entry) ?? -1;
        for (const kind of ["abilities", "trained", "entries"] as const)
          groups.push({
            choices: given.entry.grants?.[kind]?.choose ?? [],
            kind,
            path: ["catalogs", givenCatalog, "entries", givenIndex, "grants", kind, "choose"],
          });
      }
    }
    for (const group of groups)
      group.choices.forEach((choice, choiceIndex) => {
        const at = [...group.path, choiceIndex];
        const kind =
          group.kind === "trained" ? choice.what! : group.kind === "entries" ? `entries:${choice.catalog}` : group.kind;
        checkRead(choice.countFrom, [...at, "countFrom"], true);
        // ponytail: references resolve within the definition or this catalog file; cross-file
        // exclusions need a bundle validation pass with every catalog loaded.
        for (const ref of choice.excludeChoices ?? [])
          if (seen.get(ref) !== kind) add([...at, "excludeChoices"], `No earlier choice "${ref}" of the same kind`);
        if (choice.id) {
          const key = `${step.id}/${choice.id}`;
          if (seen.has(key)) add([...at, "id"], `Duplicate builder choice "${key}"`);
          seen.set(key, kind);
        }
      });
    // A grant raises what an earlier skill or save choice holds (1.871), so it must name one. With a
    // catalog file not read in this pass, or a lender not yet borrowed from, the choice may be in it: the
    // check waits for the pass that reads every file. Its step is the ruleset's own, so it must come
    // first either way.
    const earlierStep = new Set(steps.slice(0, index + 1).map((each) => each.id));
    if (step.kind === "catalog")
      for (const entry of new Set([
        ...(catalogById.get(step.catalog)?.entries ?? []),
        ...chained(stepOffers(step).map((entry) => ({ catalog: step.catalog, entry }))).map((each) => each.entry),
      ]))
        entry.grants?.trained?.fromChoices?.forEach((ref, refIndex) => {
          const kind = seen.get(ref);
          const ofEarlierStep = earlierStep.has(ref.slice(0, ref.indexOf("/")));
          if (
            ofEarlierStep &&
            (kind === "skills" || kind === "saves" || (kind === undefined && (unreadFiles || lentChoice(ref))))
          )
            return;
          const catalogIndex = definition.catalogs?.findIndex((each) => each.entries?.includes(entry)) ?? -1;
          const entryIndex = definition.catalogs?.[catalogIndex]?.entries?.indexOf(entry) ?? -1;
          add(
            ["catalogs", catalogIndex, "entries", entryIndex, "grants", "trained", "fromChoices", refIndex],
            `No earlier skill or save choice "${ref}"`,
          );
        });
  });
}
