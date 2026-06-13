/**
 * Workflow 5 : Leave Management
 * URL        : /web/index.php/leave/applyLeave
 * Test Cases : TC_LEAVE_001 – TC_LEAVE_010
 */
import { test, expect } from '../fixtures';
import { LeaveData }     from '../utils/testData';

test.describe('Leave Management @regression @leave', () => {

  // TC_LEAVE_001 ─ Apply Leave page loads
  test('TC_LEAVE_001 – Apply Leave page loads with correct heading', async ({ leavePage }) => {
    await expect(leavePage.applyLeaveTitle).toBeVisible();
    expect(leavePage.currentUrl).toContain('applyLeave');
  });

  // TC_LEAVE_002 ─ Leave Type dropdown has options
  test('TC_LEAVE_002 – Leave Type dropdown contains selectable options', async ({ leavePage }) => {
    const options = await leavePage.getLeaveTypeOptions();
    // First option is usually "-- Select --" placeholder; we expect at least 2 items
    expect(options.length).toBeGreaterThanOrEqual(2);
  });

  // TC_LEAVE_003 ─ Submitting without leave type shows required error
  test('TC_LEAVE_003 – Submitting Apply Leave form without Leave Type shows validation error', async ({ leavePage }) => {
    await leavePage.setFromDate(LeaveData.fromDate);
    await leavePage.setToDate(LeaveData.toDate);
    await leavePage.clickApply();
    const errors = await leavePage.getFieldErrors();
    expect(errors.length).toBeGreaterThanOrEqual(1);
  });

  // TC_LEAVE_004 ─ From Date field accepts date input
  test('TC_LEAVE_004 – From Date field accepts and retains date input', async ({ leavePage }) => {
    await leavePage.setFromDate(LeaveData.fromDate);
    const val = await leavePage.fromDateInput.inputValue();
    expect(val.trim().length).toBeGreaterThan(0);
  });

  // TC_LEAVE_005 ─ To Date field accepts date input
  test('TC_LEAVE_005 – To Date field accepts and retains date input', async ({ leavePage }) => {
    await leavePage.setToDate(LeaveData.toDate);
    const val = await leavePage.toDateInput.inputValue();
    expect(val.trim().length).toBeGreaterThan(0);
  });

  // TC_LEAVE_006 ─ Comment field accepts text
  test('TC_LEAVE_006 – Comment textarea accepts free text', async ({ leavePage }) => {
    await leavePage.setComment(LeaveData.comment);
    const val = await leavePage.commentInput.inputValue();
    expect(val).toContain(LeaveData.comment);
  });

  // TC_LEAVE_007 ─ Apply button is visible
  test('TC_LEAVE_007 – Apply button is visible on the Apply Leave form', async ({ leavePage }) => {
    await expect(leavePage.applyButton).toBeVisible();
  });

  // TC_LEAVE_008 ─ Reset button clears the form
  test('TC_LEAVE_008 – Reset button clears all form inputs', async ({ leavePage }) => {
    await leavePage.setFromDate(LeaveData.fromDate);
    await leavePage.setToDate(LeaveData.toDate);
    await leavePage.clickReset();
    await leavePage.page.waitForTimeout(500);
    const fromVal = await leavePage.fromDateInput.inputValue();
    // After reset the field should be empty or revert to placeholder
    expect(fromVal.trim()).toBe('');
  });

  // TC_LEAVE_009 ─ My Leave List page loads
  test('TC_LEAVE_009 – My Leave List page loads successfully', async ({ leavePage }) => {
    await leavePage.openMyLeaveList();
    expect(leavePage.currentUrl).toContain('viewMyLeaveList');
  });

  // TC_LEAVE_010 ─ My Leave list shows table or empty state
  test('TC_LEAVE_010 – My Leave List shows a table or "No Records Found" message', async ({ leavePage }) => {
    await leavePage.openMyLeaveList();
    const hasTable   = await leavePage.page.locator('.oxd-table').isVisible();
    const hasNoRec   = await leavePage.noRecordsMsg.isVisible();
    expect(hasTable || hasNoRec).toBeTruthy();
  });

});
