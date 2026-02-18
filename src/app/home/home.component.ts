import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

interface ActionCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  actionText: string;
  route: string;
  isHighlighted?: boolean;
  badge?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  isLoaded = false;

  actionCards: ActionCard[] = [
    {
      id: 'admin',
      icon: 'admin',
      title: 'Admin Panel',
      description: 'Manage university operations, users, and system settings',
      actionText: 'Access Admin',
      route: '/admin'
    },
    {
      id: 'student',
      icon: 'student',
      title: 'Student Portal',
      description: 'Access your academic records, results, and personal information',
      actionText: 'Student Login',
      route: '/student'
    },
    {
      id: 'admission',
      icon: 'admission',
      title: 'Admission Fee',
      description: 'Pay admission fees for new enrollment and course registration',
      actionText: 'Pay Now',
      route: '/admission'
    },
    {
      id: 'exam',
      icon: 'exam',
      title: 'Exam Form Fee',
      description: 'Submit examination form fees for upcoming semester exams',
      actionText: 'Pay Now',
      route: '/exam'
    },
    {
      id: 'registration',
      icon: 'registration',
      title: 'Registration Fee',
      description: 'Complete your semester registration fee payment process',
      actionText: 'Pay Now',
      route: '/registration'
    },
    {
      id: 'verification',
      icon: 'verification',
      title: 'Payment Verification',
      description: 'Verify and track your payment status and transaction history',
      actionText: 'Verify Payment',
      route: '/verification',
      isHighlighted: true,
      badge: 'Quick Access'
    }
  ];

  features = [
    {
      icon: 'secure',
      title: 'Secure Payment System',
      description: 'Bank-grade encryption ensures your financial data is always protected'
    },
    {
      icon: 'support',
      title: '24/7 Support',
      description: 'Round-the-clock assistance for all your payment and portal queries'
    },
    {
      icon: 'verified',
      title: 'University Verified',
      description: 'Official portal authorized by BNMU for all financial transactions'
    }
  ];

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoaded = true;
    }, 100);
  }

  handleCardClick(card: ActionCard): void {
    console.log(`Navigating to: ${card.route}`);
    // Route navigation logic would go here
    // this.router.navigate([card.route]);
  }

  handlePortalAccess(): void {
    console.log('Accessing Student Portal');
    // Portal access logic
  }

  getIconPath(iconName: string): string {
    const icons: { [key: string]: string } = {
      admin: 'M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z',
      student: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
      admission: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
      exam: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
      registration: 'M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z',
      verification: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z',
      secure: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z',
      support: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z',
      verified: 'M23 12l-2.44-2.78.34-3.68-3.61-.82-1.89-3.18L12 3 8.6 1.54 6.71 4.72l-3.61.81.34 3.68L1 12l2.44 2.78-.34 3.69 3.61.82 1.89 3.18L12 21l3.4 1.46 1.89-3.18 3.61-.82-.34-3.68L23 12zm-13 5l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z'
    };
    return icons[iconName] || icons['admin'];
  }
}