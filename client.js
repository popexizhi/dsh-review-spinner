/**
 * Review spinner — colors a Sidebar Session row's running spinner while one of
 * that Session's direct, still-running subagents is a review run.
 *
 * The row marker itself is invisible: it exists so one CSS rule can recolor the
 * host's own `ongoing` spinner inside that row only. A review run is recognized
 * by the subagent's durable name/label (`review`, `复核`), which is how review
 * delegations are commonly named after the job they do (`docs-review`, `a11y-review`),
 * so the name alone is the cheapest signal available to the Client.
 *
 * `--dsh-review-spinner-color` overrides the purple without editing this file.
 */
window.__ModuleLoader__.load({
  id: 'dsh-review-spinner',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /** Durable subagent name/label marker of a review delegation. */
    const REVIEW_MARKER = /review|复核/i

    /**
     * A row carrying this plugin's marker gets two cues: its own `ongoing`
     * spinner turns, and a bar runs down the row's leading edge.
     *
     * Depth plum (`#86198f`) measures 5.8:1 against the 豆沙绿 sidebar surface
     * (185,226,192), where the default run-off spinner measures 2.6:1, and its
     * color differs from the default grey by ΔE00 ≈ 31 — so it reads as "not
     * the normal spinner" rather than just a darker one. Red is deliberately
     * avoided: the sidebar already spends red on errors and amber on pending
     * confirmation.
     *
     * A review run has to be recognizable at a glance in a 16px status cell, so
     * the ring fills that cell, the arc is drawn thicker, and the track
     * brightens enough to read the full circle instead of a lone arc. The bar
     * carries the same color over ~8× the ring's area for peripheral vision.
     */
    const ROW = '[data-row-key^="session:"]:has([data-dsh-review-active])'
    const SCOPE = `${ROW} svg[data-state="ongoing"]`
    const STYLE = [
      `${ROW}{box-shadow:inset 3px 0 0 var(--dsh-review-spinner-color,#86198f)}`,
      `${SCOPE}{color:var(--dsh-review-spinner-color,#86198f);width:16px;height:16px}`,
      `${SCOPE} circle{stroke-width:3.2}`,
      `${SCOPE} circle:first-of-type{opacity:.45}`,
    ].join('')

    /**
     * Whether a catalog entry names a review delegation.
     * @param entry - one direct-child catalog entry.
     * @returns true when the name or label carries the review marker.
     */
    function isReview(entry) {
      if (entry === null || typeof entry !== 'object') return false
      return REVIEW_MARKER.test(`${entry.name ?? ''} ${entry.label ?? ''}`)
    }

    /**
     * Entry point. Stays inert on a Host that does not offer the Session
     * selector hooks, so a framework change can never blank the row through a
     * thrown component; hook order stays stable inside {@link ReviewMarker}.
     * @param props - the row's Session plus the shared Session selector hooks.
     * @returns the marker, or nothing.
     */
    function ReviewSpinner(props) {
      if (typeof props.useSessions !== 'function' || typeof props.useSessionStatus !== 'function') return null
      return h(ReviewMarker, props)
    }

    /**
     * Invisible row marker rendered while this Session runs a review subagent.
     * @param props - the row's Session plus the shared Session selector hooks.
     * @returns the marker with its style rule, or nothing.
     */
    function ReviewMarker({ sessionId, useSessions, useSessionStatus }) {
      const catalog = useSessions(state => state.projectionsBySession[sessionId]?.values?.subagentCatalog)
      const rows = useSessions(state => state.byId)
      const statuses = useSessionStatus(snapshot => snapshot)
      const active = React.useMemo(() => {
        if (!Array.isArray(catalog) || catalog.length === 0) return false
        return catalog.some(child => isReview(child)
          && (statuses.get(child.id)?.running ?? rows[child.id]?.running) === true)
      }, [catalog, rows, statuses])
      if (!active) return null
      return h(
        React.Fragment,
        null,
        h('style', null, STYLE),
        h('span', { 'data-dsh-review-active': '', 'aria-hidden': true, style: { display: 'none' } }),
      )
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('sidebar.session.row.trailing', () => ctx.slots.register({
          name: 'sidebar.session.row.trailing',
          id: 'review-spinner',
          order: 50,
        }, ReviewSpinner))
      },
    }
  },
})
