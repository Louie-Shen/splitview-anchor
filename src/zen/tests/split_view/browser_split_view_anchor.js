/* Any copyright is dedicated to the Public Domain.
   https://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

add_task(async function test_anchored_split_replaces_other_tab() {
  const anchorTab = await addTabTo(gBrowser, getUrlForNthTab(1));
  const originalPeer = await addTabTo(gBrowser, getUrlForNthTab(2));
  const replacementTab = await addTabTo(gBrowser, getUrlForNthTab(3));

  await createSplitView([anchorTab, originalPeer]);
  Assert.ok(
    gZenViewSplitter.setAnchorTab(anchorTab),
    "The first tab can be anchored"
  );

  gBrowser.selectedTab = replacementTab;

  Assert.ok(
    gZenViewSplitter.splitViewActive,
    "Selecting another tab keeps the split view active"
  );
  Assert.ok(anchorTab.splitView, "The anchored tab remains in the split");
  Assert.ok(
    replacementTab.splitView,
    "The selected tab replaces the unanchored split tab"
  );
  Assert.ok(!originalPeer.splitView, "The previous split peer remains open");
  Assert.deepEqual(
    anchorTab.group.tabs,
    [anchorTab, replacementTab],
    "The split group contains the anchor and replacement"
  );

  gZenViewSplitter.toggleAnchorTab(anchorTab);
  gBrowser.selectedTab = originalPeer;
  Assert.ok(
    !gZenViewSplitter.splitViewActive,
    "Selecting another tab deactivates an unlocked split normally"
  );

  for (const tab of [anchorTab, originalPeer, replacementTab]) {
    await BrowserTestUtils.removeTab(tab);
  }
});
