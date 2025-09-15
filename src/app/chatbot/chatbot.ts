import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css'
})
export class ChatbotComponent {
  messages: { text: string; isUser: boolean }[] = [
    { text: 'Hello! How can I help you with your order?', isUser: false }
  ];
  userInput: string = '';

  sendMessage() {
    if (this.userInput.trim()) {
      this.messages.push({ text: this.userInput, isUser: true });
      // Mock AI response for restaurant queries
      const response = this.getAIResponse(this.userInput.toLowerCase());
      setTimeout(() => {
        this.messages.push({ text: response, isUser: false });
      }, 500);
      this.userInput = '';
    }
  }

  private getAIResponse(input: string): string {
    if (input.includes('burger')) {
      return 'The Burger is $10. Would you like to add it to your cart?';
    } else if (input.includes('pizza')) {
      return 'The Pizza is $12. Ready to order?';
    } else if (input.includes('menu')) {
      return 'Our menu includes Burger ($10), Pizza ($12), Salad ($8), and Pasta ($11). What would you like?';
    } else if (input.includes('order')) {
      return 'Great! You can place your order through the menu. Estimated wait time is 15 minutes.';
    } else {
      return 'I can help with menu items or orders. What would you like to know?';
    }
  }
}
