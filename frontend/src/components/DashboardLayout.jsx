/**
 * PROPER DASHBOARD LAYOUT STRUCTURE
 * 
 * This demonstrates the CORRECT way to structure a dashboard layout
 * using flexbox instead of fixed positioning and margin hacks.
 * 
 * Key principles:
 * 1. Use flex for layout, NOT absolute/fixed positioning
 * 2. Sidebar reserves space (w-64), doesn't overlap
 * 3. Navbar is inside the flex column, not floating
 * 4. Content scrolls independently
 * 5. Everything stays aligned automatically
 */

import Sidebar from './Sidebar'
import Navbar from './Navbar'

const DashboardLayout = ({ children, activeTab, onNavigate, profile, onLogout, pageTitle }) => {
  return (
    // Root container: full screen flex row
    <div className="flex h-screen bg-gray-50">
      
      {/* SIDEBAR - Fixed width, doesn't grow */}
      <Sidebar activeTab={activeTab} onNavigate={onNavigate} />

      {/* MAIN AREA - Takes remaining space, flex column */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* NAVBAR - Fixed height, doesn't shrink */}
        <Navbar 
          pageTitle={pageTitle} 
          profile={profile} 
          onLogout={onLogout} 
        />

        {/* CONTENT - Scrollable, takes remaining space */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout

/**
 * LAYOUT BREAKDOWN:
 * 
 * <div className="flex h-screen bg-gray-50">
 *   ↑ Root: flex row, full height
 * 
 *   <Sidebar />
 *   ↑ Sidebar: w-64 (fixed width), doesn't grow
 *   ↑ Reserves space, content flows around it
 * 
 *   <div className="flex-1 flex flex-col overflow-hidden">
 *     ↑ Main area: takes remaining space
 *     ↑ flex-col: stacks navbar + content vertically
 *     ↑ overflow-hidden: prevents scrollbars on container
 * 
 *     <Navbar />
 *     ↑ Navbar: h-16 (fixed height), flex-shrink-0
 *     ↑ Doesn't shrink, stays at top
 * 
 *     <main className="flex-1 overflow-y-auto p-8">
 *     ↑ Content: takes remaining space
 *     ↑ overflow-y-auto: scrolls independently
 *     ↑ p-8: padding inside scrollable area
 * 
 * WHY THIS WORKS:
 * 
 * 1. Sidebar width is reserved
 *    → Content doesn't shift
 *    → No overlap
 * 
 * 2. Navbar is in the flex flow
 *    → Stays at top of content area
 *    → Aligned with content
 * 
 * 3. Content scrolls independently
 *    → Navbar stays visible
 *    → Sidebar stays visible
 * 
 * 4. Everything is responsive
 *    → Sidebar can collapse (change w-64 to w-20)
 *    → Content adapts automatically
 *    → No manual positioning needed
 * 
 * WHAT NOT TO DO:
 * 
 * ❌ position: absolute
 * ❌ position: fixed (for layout)
 * ❌ margin-left: 256px (use flex instead)
 * ❌ margin-top: 64px (use flex instead)
 * ❌ w-screen (breaks flex)
 * ❌ w-full on flex children (use flex-1)
 * 
 * RESPONSIVE SIDEBAR:
 * 
 * To make sidebar collapsible:
 * 
 * <aside className={`${isCollapsed ? 'w-20' : 'w-64'} transition-all`}>
 * 
 * The flex layout handles it automatically!
 * No need to adjust navbar or content.
 */
