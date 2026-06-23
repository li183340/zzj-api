import { IsNotEmpty } from "class-validator";

export class RefundDto {
    @IsNotEmpty()
    patientId: string
    @IsNotEmpty()
    patientName: string
    @IsNotEmpty()
    operator: string
    @IsNotEmpty()
    outRefundNo: string
    @IsNotEmpty()
    outTradeNo: string
    @IsNotEmpty()
    reason: string
    @IsNotEmpty()
    refundAmount: string
    @IsNotEmpty()
    totalAmount: string
}