// ============================================
// LOMMEL TOURISM DASHBOARD - JAVASCRIPT
// Interactive Data Visualization & Controls
// ============================================

// ============================================
// DATA OBJECTS
// ============================================

const tourismData = {
  // Visitor Statistics (2017-2021)
  visitorTrends: {
    years: ['2017', '2018', '2019', '2020', '2021'],
    overnachtingen: [978506, 985902, 1027332, 496428, 661010],
    aankomsten: [246942, 254605, 264417, 123727, 166054]
  },

  // Accommodation Distribution
  accommodation: {
    categories: ['Camping', 'Vakantiepark', 'Hotel', 'Vakantiewoning', 'B&B', 'Camperterrein', 'Kamers'],
    bedden: [7584, 3250, 321, 80, 58, 32, 38],
    percentages: [66.7, 28.6, 2.8, 0.7, 0.5, 0.3, 0.3]
  },

  // Student Research - Activities
  studentActivities: {
    activities: ['Kayaking', 'Wandelen/Hiking', 'Waterski', 'Café de Kroon', 'Glazenhuis', 'Fietsen', 'Windmill', 'De Reus'],
    counts: [10, 9, 8, 7, 5, 4, 3, 2]
  },

  // Student Research - Transport
  studentTransport: {
    modes: ['Auto', 'Trein', 'Bus'],
    preferences: [60, 30, 10]
  },

  // Key Metrics
  keyMetrics: {
    totalBeds: 11363,
    overnachtingen2019: 1027332,
    marketShareLimburg: 23.3,
    growthRate2019: 4.2
  }
};

// ============================================
// CHART CONFIGURATIONS
// ============================================

// Global Chart.js defaults
Chart.defaults.color = 'hsl(40, 5%, 70%)';
Chart.defaults.borderColor = 'hsla(0, 0%, 100%, 0.1)';
Chart.defaults.font.family = 'Inter, sans-serif';

// ============================================
// VISITOR TRENDS CHART
// ============================================

function createVisitorsChart() {
  const ctx = document.getElementById('visitorsChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: tourismData.visitorTrends.years,
      datasets: [
        {
          label: 'Overnight Stays',
          data: tourismData.visitorTrends.overnachtingen,
          borderColor: 'hsl(38, 85%, 60%)',
          backgroundColor: 'hsla(38, 85%, 60%, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: 'hsl(38, 85%, 60%)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        },
        {
          label: 'Arrivals',
          data: tourismData.visitorTrends.aankomsten,
          borderColor: 'hsl(175, 65%, 45%)',
          backgroundColor: 'hsla(175, 65%, 45%, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: 'hsl(175, 65%, 45%)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 13,
              weight: '500'
            }
          }
        },
        tooltip: {
          backgroundColor: 'hsla(220, 18%, 12%, 0.95)',
          titleColor: 'hsl(40, 10%, 95%)',
          bodyColor: 'hsl(40, 5%, 70%)',
          borderColor: 'hsla(38, 85%, 60%, 0.5)',
          borderWidth: 1,
          padding: 12,
          displayColors: true,
          callbacks: {
            label: function (context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ';
              }
              label += new Intl.NumberFormat('en-US').format(context.parsed.y);
              return label;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'hsla(0, 0%, 100%, 0.05)'
          },
          ticks: {
            callback: function (value) {
              return new Intl.NumberFormat('en-US', {
                notation: 'compact',
                compactDisplay: 'short'
              }).format(value);
            }
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      },
      animation: {
        duration: 1500,
        easing: 'easeInOutQuart'
      }
    }
  });
}

// ============================================
// ACCOMMODATION CHART
// ============================================

function createAccommodationChart() {
  const ctx = document.getElementById('accommodationChart');
  if (!ctx) return;

  const colors = [
    'hsl(38, 85%, 60%)',
    'hsl(175, 65%, 45%)',
    'hsl(12, 85%, 65%)',
    'hsl(265, 70%, 65%)',
    'hsl(145, 60%, 50%)',
    'hsl(200, 70%, 55%)',
    'hsl(280, 60%, 60%)'
  ];

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: tourismData.accommodation.categories,
      datasets: [{
        data: tourismData.accommodation.bedden,
        backgroundColor: colors,
        borderColor: 'hsl(220, 18%, 20%)',
        borderWidth: 3,
        hoverOffset: 20
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            usePointStyle: true,
            padding: 15,
            font: {
              size: 12,
              weight: '500'
            },
            generateLabels: function (chart) {
              const data = chart.data;
              return data.labels.map((label, i) => {
                const value = data.datasets[0].data[i];
                const percentage = tourismData.accommodation.percentages[i];
                return {
                  text: `${label} (${percentage}%)`,
                  fillStyle: colors[i],
                  hidden: false,
                  index: i
                };
              });
            }
          }
        },
        tooltip: {
          backgroundColor: 'hsla(220, 18%, 12%, 0.95)',
          titleColor: 'hsl(40, 10%, 95%)',
          bodyColor: 'hsl(40, 5%, 70%)',
          borderColor: 'hsla(38, 85%, 60%, 0.5)',
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: function (context) {
              const label = context.label || '';
              const value = new Intl.NumberFormat('en-US').format(context.parsed);
              const percentage = tourismData.accommodation.percentages[context.dataIndex];
              return `${label}: ${value} beds (${percentage}%)`;
            }
          }
        }
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1500,
        easing: 'easeInOutQuart'
      }
    }
  });
}

// ============================================
// STUDENT ACTIVITIES CHART
// ============================================

function createActivitiesChart() {
  const ctx = document.getElementById('activitiesChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: tourismData.studentActivities.activities,
      datasets: [{
        label: 'Number of mentions',
        data: tourismData.studentActivities.counts,
        backgroundColor: [
          'hsla(38, 85%, 60%, 0.8)',
          'hsla(175, 65%, 45%, 0.8)',
          'hsla(12, 85%, 65%, 0.8)',
          'hsla(265, 70%, 65%, 0.8)',
          'hsla(145, 60%, 50%, 0.8)',
          'hsla(200, 70%, 55%, 0.8)',
          'hsla(280, 60%, 60%, 0.8)',
          'hsla(50, 70%, 60%, 0.8)'
        ],
        borderColor: [
          'hsl(38, 85%, 60%)',
          'hsl(175, 65%, 45%)',
          'hsl(12, 85%, 65%)',
          'hsl(265, 70%, 65%)',
          'hsl(145, 60%, 50%)',
          'hsl(200, 70%, 55%)',
          'hsl(280, 60%, 60%)',
          'hsl(50, 70%, 60%)'
        ],
        borderWidth: 2,
        borderRadius: 8,
        barThickness: 40
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'hsla(220, 18%, 12%, 0.95)',
          titleColor: 'hsl(40, 10%, 95%)',
          bodyColor: 'hsl(40, 5%, 70%)',
          borderColor: 'hsla(38, 85%, 60%, 0.5)',
          borderWidth: 1,
          padding: 12
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: {
            color: 'hsla(0, 0%, 100%, 0.05)'
          },
          ticks: {
            stepSize: 2
          }
        },
        y: {
          grid: {
            display: false
          }
        }
      },
      animation: {
        duration: 1500,
        easing: 'easeInOutQuart'
      }
    }
  });
}

// ============================================
// STUDENT TRANSPORT CHART
// ============================================

function createTransportChart() {
  const ctx = document.getElementById('transportChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: tourismData.studentTransport.modes,
      datasets: [{
        data: tourismData.studentTransport.preferences,
        backgroundColor: [
          'hsl(38, 85%, 60%)',
          'hsl(175, 65%, 45%)',
          'hsl(12, 85%, 65%)'
        ],
        borderColor: 'hsl(220, 18%, 20%)',
        borderWidth: 3,
        hoverOffset: 15
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: {
              size: 13,
              weight: '500'
            }
          }
        },
        tooltip: {
          backgroundColor: 'hsla(220, 18%, 12%, 0.95)',
          titleColor: 'hsl(40, 10%, 95%)',
          bodyColor: 'hsl(40, 5%, 70%)',
          borderColor: 'hsla(38, 85%, 60%, 0.5)',
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: function (context) {
              const label = context.label || '';
              const value = context.parsed;
              return `${label}: ${value}%`;
            }
          }
        }
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1500,
        easing: 'easeInOutQuart'
      }
    }
  });
}

// ============================================
// NAVIGATION & INTERACTIONS
// ============================================

function initNavigation() {
  const navPills = document.querySelectorAll('.nav-pill');

  navPills.forEach(pill => {
    pill.addEventListener('click', () => {
      // Remove active class from all pills
      navPills.forEach(p => p.classList.remove('active'));

      // Add active class to clicked pill
      pill.classList.add('active');

      // Get target section
      const targetSection = pill.getAttribute('data-section');

      // Scroll to section if it exists
      if (targetSection && targetSection !== 'overview') {
        const section = document.getElementById(`${targetSection}-section`);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        // Scroll to top for overview
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

// ============================================
// PERSONA CARD INTERACTIONS
// ============================================

function initPersonaCards() {
  const personaCards = document.querySelectorAll('.persona-card');

  personaCards.forEach(card => {
    card.addEventListener('click', () => {
      // Add a subtle pulse animation
      card.style.animation = 'none';
      setTimeout(() => {
        card.style.animation = '';
      }, 10);

      // You could add modal functionality here to show more details
      console.log('Persona clicked:', card.getAttribute('data-persona'));
    });
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all sections
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
  });
}

// ============================================
// INITIALIZE APP
// ============================================

function init() {
  console.log('🎨 Lommel Tourism Dashboard Initialized');
  console.log('📊 Data loaded:', tourismData);

  // Create all charts
  createVisitorsChart();
  createAccommodationChart();
  createActivitiesChart();
  createTransportChart();

  // Initialize interactions
  initNavigation();
  initPersonaCards();
  initScrollAnimations();

  // Add smooth fade-in effect to stats
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 * index);
  });
}

// ============================================
// RUN ON DOM READY
// ============================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ============================================
// EXPORT DATA (for console debugging)
// ============================================

window.lommelData = tourismData;
console.log('💡 Tip: Access data via window.lommelData in console');
