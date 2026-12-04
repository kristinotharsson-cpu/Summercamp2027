#!/bin/zsh
# Runs the weekly job one extra time on a set day, then removes its own schedule.
#
#   build/run_once.sh <launchd label> <YYYY-MM-DD> [script to run]
#
# Use it when a camp says which day its dates come out, so the page does not wait
# for the next Monday. launchd cannot run something just once: a job set for Dec 14
# fires every Dec 14. So this script removes the launchd job that started it as
# soon as it has run. The schedule is the file ~/Library/LaunchAgents/<label>.plist;
# build/README.md shows how to make one.
#
#   - before the day: does nothing and keeps the schedule
#   - on the day, or up to 7 days late (the Mac may have been asleep or off): runs
#   - later than that: removes the schedule without running
#   - started again after it has run: clears the leftover schedule and stops
#
# The third argument is for testing. It swaps the weekly job for another script.
set -u
export PATH="/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
USAGE="usage: run_once.sh <launchd label> <YYYY-MM-DD> [script]"
LABEL="${1:?$USAGE}"
DAY="${2:?$USAGE}"
DIR="/Users/cseries/projects/summer-camps-2027"
JOB="${3:-$DIR/build/weekly_update.sh}"
LOG="$DIR/build/weekly-run.log"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"

# This script deletes the plist named by its label, so it only accepts its own kind.
# Without this, a typo could delete the Monday job's schedule.
case "$LABEL" in
  com.jqes.summercamp.once-*) ;;
  *) echo "run_once.sh: the label must start with com.jqes.summercamp.once-" >&2; exit 1 ;;
esac

say() { echo "[run_once $LABEL $(date '+%Y-%m-%d %H:%M')] $*" >> "$LOG"; }

remove_schedule() {
  rm -f "$PLIST"
  say "schedule removed"
  # Keep this last. Booting out the job that is running this script stops the script.
  launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null
}

if [ ! -f "$PLIST" ]; then
  say "no schedule file, so this has already run: clearing what is left"
  launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null
  exit 0
fi

START=$(date -j -f '%Y-%m-%d %H:%M:%S' "$DAY 00:00:00" '+%s' 2>/dev/null)
if [ -z "$START" ]; then
  say "cannot read the date '$DAY', nothing run"
  exit 1
fi
NOW=$(date '+%s')
if [ "$NOW" -lt "$START" ]; then
  say "too early for $DAY, nothing run"
  exit 0
fi
if [ "$NOW" -gt $((START + 8 * 86400)) ]; then
  say "more than 7 days past $DAY, not running"
  remove_schedule
  exit 0
fi

# If the Mac slept through both this job's time and the Monday job's time, launchd
# starts the two together on wake. Two runs at once would fight over the same files
# and the same commit, so give the Monday job a head start and let it finish first.
[ $# -lt 3 ] && sleep 90
WAITED=0
while pgrep -f "build/weekly_update.sh" >/dev/null 2>&1 && [ "$WAITED" -lt 120 ]; do
  sleep 30
  WAITED=$((WAITED + 1))
done
[ "$WAITED" -gt 0 ] && say "waited $((WAITED / 2)) min for the Monday job to finish"

say "extra run for $DAY starting: $JOB"
/bin/zsh "$JOB"
say "extra run finished (exit $?)"
remove_schedule
