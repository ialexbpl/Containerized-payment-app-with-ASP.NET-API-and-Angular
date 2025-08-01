import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { PaymentDetail } from './payment-detail.model';
import { NgForm } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class PaymentDetailService {
  url: string = environment.apiBaseUrl + '/PaymentDetail';
  list: PaymentDetail[] = [];
  formData: PaymentDetail = new PaymentDetail();
  formSubmitted: boolean = false; // Flag to track if the form has been submitted
  constructor(private http: HttpClient) {}

  refreshList() {
    this.http.get(this.url).subscribe({
      next: (res) => {
        this.list = res as PaymentDetail[];
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  postPaymentDetail() {
    return this.http.post(this.url, this.formData); // Sends the current form data to the API using a POST req
  }

 putPaymentDetail() {
    return this.http.put(this.url+'/'+this.formData.paymentDetailId, this.formData); // Sends the current form data to the API using a POST req
  }

deletePaymentDetail(id: number) {
    return this.http.delete(this.url+'/'+id); // Sends the current form data to the API using a POST req
  }


  resetForm(form: NgForm) {
    form.form.reset();
    this.formData = new PaymentDetail();
    this.formSubmitted  = false; // Reset formSubmitted to false after resetting the form
  }
}
