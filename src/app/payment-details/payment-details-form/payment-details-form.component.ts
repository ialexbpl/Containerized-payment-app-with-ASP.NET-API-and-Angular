import { Component } from '@angular/core';
import { PaymentDetailService } from '../../shared/payment-detail.service';
import { NgForm } from '@angular/forms';
import { PaymentDetail } from '../../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-details-form',
  standalone: false,
  templateUrl: './payment-details-form.component.html',
  styleUrl: './payment-details-form.component.css',
})
export class PaymentDetailsFormComponent {
  constructor(
    public service: PaymentDetailService,
    private toastr: ToastrService
  ) {}

  onSubmit(form: NgForm) {
    this.service.formSubmitted = true; // Set formSubmitted to true when the form is submitted
    if (form.valid) 
      {
      this.service.postPaymentDetail().subscribe({
        next: (res) => {
          this.service.list = res as PaymentDetail[];
          this.service.resetForm(form);
          this.toastr.success(
            'Inserted successfully',
            'Payment Detail Register'
          );
        },
        error: (err) => {
          console.log(err);
        },
      })
      }
  }
}


