export type ProductProps = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export class Product {
  private props: ProductProps;

  private constructor(props: ProductProps) {
    this.props = props;
  }

  public static create(name: string, price: number): Product {
    return new Product({
      id: crypto.randomUUID().toString(),
      name,
      price,
      quantity: 0,
    });
  }

  public static with(props: ProductProps): Product {
    return new Product(props);
  }

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get price(): number {
    return this.props.price;
  }

  public get quantity(): number {
    return this.props.quantity;
  }

  public getTotalValue(): number {
    return this.props.price * this.props.quantity;
  }

  public updateName(newName: string): void {
    this.props.name = newName;
  }

  public updatePrice(newPrice: number): void {
    this.props.price = newPrice;
  }

  public updateQuantity(newQuantity: number): void {
    this.props.quantity = newQuantity;
  }
}
