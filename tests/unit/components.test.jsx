import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Navbar from '../../src/components/Navbar.jsx'
import HeroSection from '../../src/components/HeroSection.jsx'
import AboutSection from '../../src/components/AboutSection.jsx'
import ProjectsGridSection from '../../src/components/ProjectsGridSection.jsx'
import ProjectModal from '../../src/components/ProjectModal.jsx'
import SkillsetSection from '../../src/components/SkillsetSection.jsx'
import ExperienceSection from '../../src/components/ExperienceSection.jsx'
import CertificationsSection from '../../src/components/CertificationsSection.jsx'
import PublicationsSection from '../../src/components/PublicationsSection.jsx'
import BenchmarksSection from '../../src/components/BenchmarksSection.jsx'
import QuickFactsSection from '../../src/components/QuickFactsSection.jsx'
import ContactFooter from '../../src/components/ContactFooter.jsx'
import Preloader from '../../src/components/Preloader.jsx'
import { allProjects } from '../../src/data/projects.js'
import { certificationsData, profile, quickFacts } from '../../src/data/portfolio.js'

vi.mock('../../src/components/LiquidChrome.jsx', () => ({
  default: () => <div data-testid="liquid-chrome-mock" />,
}))

vi.mock('../../src/components/Lanyard.jsx', () => ({
  default: () => <div data-testid="lanyard-mock" />,
}))

vi.mock('../../src/utils/preloadAssets.js', () => ({
  warmAllPortfolioAssets: () => Promise.resolve(),
}))

describe('Navbar Component', () => {
  it('opens and closes menu drawer, responds to Escape, and triggers navigation', () => {
    const onNavigate = vi.fn()
    const { container } = render(<Navbar onNavigate={onNavigate} />)

    const toggle = container.querySelector('.nav__btn')
    const menu = container.querySelector('#site-menu')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(menu).toHaveAttribute('hidden')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(menu).not.toHaveAttribute('hidden')

    const aboutLink = menu.querySelector('a[href="#about"]')
    fireEvent.click(aboutLink)
    expect(onNavigate).toHaveBeenCalledWith('#about')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('HeroSection & AboutSection', () => {
  it('renders recruiter proof points without open-to-work banner and triggers contact CTA', () => {
    const onNavigate = vi.fn()
    const { container } = render(<HeroSection onNavigate={onNavigate} />)

    expect(screen.getByRole('heading', { level: 1, name: /Bahasuru Nayanakantha/i })).toBeInTheDocument()
    expect(container.querySelector('.hero__availability')).toBeNull()
    expect(screen.queryByText(/open to/i)).toBeNull()

    const hireLink = screen.getByRole('link', { name: /Hire \/ Contact/i })
    fireEvent.click(hireLink)
    expect(onNavigate).toHaveBeenCalledWith('#footer')
  })

  it('switches qualification tabs in AboutSection', async () => {
    await act(async () => {
      render(<AboutSection onNavigate={vi.fn()} />)
    })
    const expTab = screen.getByRole('tab', { name: /Experience/i })
    const eduTab = screen.getByRole('tab', { name: /Education/i })
    const certsTab = screen.getByRole('tab', { name: /Certifications/i })
    expect(expTab).toHaveAttribute('aria-selected', 'true')

    fireEvent.click(eduTab)
    expect(eduTab).toHaveAttribute('aria-selected', 'true')
    expect(expTab).toHaveAttribute('aria-selected', 'false')

    fireEvent.click(certsTab)
    expect(certsTab).toHaveAttribute('aria-selected', 'true')
  })
})

describe('ProjectsGridSection & ProjectModal', () => {
  it('filters by category and search query, expands all 30 projects, and opens project modal', () => {
    const onSelectProject = vi.fn()
    render(<ProjectsGridSection onSelectProject={onSelectProject} />)

    const getProjectButtons = () =>
      screen.getAllByRole('button', { name: /Open details for /i })

    expect(getProjectButtons()).toHaveLength(6)

    const loadAllBtn = screen.getByRole('button', { name: /Load All/i })
    fireEvent.click(loadAllBtn)
    expect(getProjectButtons()).toHaveLength(30)

    const aiTab = screen.getByRole('tab', { name: /AI & ML/i })
    fireEvent.click(aiTab)
    const aiCards = getProjectButtons()
    expect(aiCards.length).toBeGreaterThan(0)
    expect(aiCards.length).toBeLessThan(30)

    const searchInput = screen.getByRole('searchbox')
    expect(searchInput.placeholder).toContain('LangGraph')
    fireEvent.change(searchInput, { target: { value: 'zzzz-nonexistent-query' } })
    expect(screen.getByText(/No projects match/i)).toBeInTheDocument()

    const resetBtn = screen.getByRole('button', { name: /Reset Filters/i })
    fireEvent.click(resetBtn)
    expect(getProjectButtons()).toHaveLength(6)

    fireEvent.click(getProjectButtons()[0])
    expect(onSelectProject).toHaveBeenCalledTimes(1)
  })

  it('cycles next/previous projects and closes cleanly inside ProjectModal', () => {
    const onClose = vi.fn()
    const onSelectProject = vi.fn()
    const first = allProjects[0]

    render(
      <ProjectModal
        project={first}
        onClose={onClose}
        onSelectProject={onSelectProject}
      />,
    )

    expect(screen.getByRole('heading', { name: first.title })).toBeInTheDocument()
    const nextBtn = screen.getByRole('button', { name: /Next project:/i })
    fireEvent.click(nextBtn)
    expect(onSelectProject).toHaveBeenCalledWith(allProjects[1])

    const closeBtn = screen.getByRole('button', { name: /Close project dialog/i })
    fireEvent.click(closeBtn)
    expect(onClose).toHaveBeenCalled()
  })
})

describe('Skillset, Experience, Certifications, Publications, Benchmarks & QuickFacts', () => {
  it('switches skillset chips and groups Core Pillars and Tech Matrix with unified reveal', () => {
    const { container } = render(<SkillsetSection />)

    expect(container.querySelector('.expertise-grid')).toHaveClass('reveal-up')
    expect(container.querySelector('.stack-grid')).toHaveClass('reveal-up')
    expect(container.querySelectorAll('.expertise-card.reveal-up')).toHaveLength(0)
    expect(container.querySelectorAll('.stack-card.reveal-up')).toHaveLength(0)

    const nlpChip = screen.getByRole('button', { name: /NLP & RAG/i })
    fireEvent.click(nlpChip)
    expect(nlpChip).toHaveAttribute('aria-pressed', 'true')
    expect(container.querySelector('#skills-desc')).toHaveTextContent(/LangGraph|Ollama|Text-to-SQL/i)
  })

  it('renders experience milestones without graduation countdown', () => {
    const { container } = render(<ExperienceSection />)
    expect(container.querySelector('.grad-countdown')).toBeNull()
    expect(container.querySelectorAll('.xp__row')).toHaveLength(6)
  })

  it('filters certifications by category and keeps publication links intact', () => {
    const { container } = render(
      <>
        <CertificationsSection />
        <PublicationsSection />
      </>,
    )

    const initialCards = container.querySelectorAll('.certs__card:not(.certs__card--cta)')
    expect(initialCards.length).toBe(certificationsData.items.length)

    const filterBtns = container.querySelectorAll('.certs__filter')
    fireEvent.click(filterBtns[1])
    const filteredCards = container.querySelectorAll('.certs__card:not(.certs__card--cta)')
    expect(filteredCards.length).toBeGreaterThan(0)
    expect(filteredCards.length).toBeLessThan(certificationsData.items.length)

    expect(container.querySelectorAll('.publication').length).toBe(2)
  })

  it('navigates benchmarks via mobile prev/next controls and triggers project modal on click', () => {
    const onSelectProject = vi.fn()
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 390,
    })

    const { container } = render(<BenchmarksSection onSelectProject={onSelectProject} />)
    const viewport = container.querySelector('.tm__viewport')
    const scrollToSpy = vi.spyOn(viewport, 'scrollTo').mockImplementation(() => {})

    const prevBtn = container.querySelector('.bench-nav__btn--prev')
    const nextBtn = container.querySelector('.bench-nav__btn--next')
    expect(prevBtn).toBeEnabled()
    expect(container.querySelector('.bench-nav__meta')).toHaveTextContent('Swipe · 01 / 06')

    fireEvent.click(nextBtn)
    expect(scrollToSpy).toHaveBeenCalled()

    const inspectBtns = screen.getAllByRole('button', { name: /Inspect Project/i })
    fireEvent.click(inspectBtns[0])
    expect(onSelectProject).toHaveBeenCalledTimes(1)
  })

  it('toggles Quick Facts accordion and groups all items inside unified reveal container', () => {
    const { container } = render(<QuickFactsSection />)
    expect(container.querySelector('.faq-list')).toHaveClass('reveal-up')
    expect(container.querySelectorAll('.faq-item.reveal-up')).toHaveLength(0)

    const faqBtns = container.querySelectorAll('.faq-item__btn')
    expect(faqBtns).toHaveLength(quickFacts.length)
    expect(faqBtns[0]).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(faqBtns[0])
    expect(faqBtns[0]).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(faqBtns[1])
    expect(faqBtns[1]).toHaveAttribute('aria-expanded', 'true')
  })

  it('copies primary email in ContactFooter', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    render(<ContactFooter />)
    const copyBtn = screen.getByRole('button', { name: /Copy Primary Email/i })
    await act(async () => {
      fireEvent.click(copyBtn)
    })

    expect(writeText).toHaveBeenCalledWith(profile.email)
    await waitFor(() => {
      expect(screen.getByText(/Email Copied/i)).toBeInTheDocument()
    })
  })
})

describe('AboutChat Component', () => {
  it('shows clear fallback error when VITE_CHAT_API_URL is unconfigured', async () => {
    vi.resetModules()
    vi.stubEnv('VITE_CHAT_API_URL', '')
    const { default: AboutChat } = await import('../../src/components/AboutChat.jsx')

    render(<AboutChat />)
    fireEvent.click(screen.getByRole('button', { name: /Ask about me/i }))
    fireEvent.click(screen.getByRole('button', { name: /What has he built with AI/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/Chat is not connected yet/i)
  })

  it('sends user question to API, renders reply, and supports reset', async () => {
    vi.resetModules()
    vi.stubEnv('VITE_CHAT_API_URL', 'https://chat.example/api/chat')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ reply: 'I published papers with Springer Nature and IEEE.' }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        ),
      ),
    )

    const { default: AboutChat } = await import('../../src/components/AboutChat.jsx')
    render(<AboutChat />)

    fireEvent.click(screen.getByRole('button', { name: /Ask about me/i }))
    const input = screen.getByPlaceholderText(/Ask about projects, research/i)
    fireEvent.change(input, { target: { value: 'Tell me about publications' } })
    fireEvent.submit(input.closest('form'))

    await waitFor(() => {
      expect(screen.getByText(/Springer Nature and IEEE/i)).toBeInTheDocument()
    })

    const resetBtn = screen.getByRole('button', { name: /Start a new conversation/i })
    fireEvent.click(resetBtn)
    expect(screen.queryByText(/Tell me about publications/i)).toBeNull()
  })
})

describe('Preloader Component', () => {
  it('invokes onComplete once minimum timer and preloading settle', async () => {
    vi.useFakeTimers({
      toFake: [
        'setTimeout',
        'clearTimeout',
        'requestAnimationFrame',
        'cancelAnimationFrame',
        'Date',
        'performance',
      ],
    })
    const onComplete = vi.fn()
    render(<Preloader onComplete={onComplete} />)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500)
    })

    expect(onComplete).toHaveBeenCalledTimes(1)
    vi.useRealTimers()
  })
})
