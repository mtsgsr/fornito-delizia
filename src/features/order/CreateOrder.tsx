export default function CreateOrder() {
  return (
    <div>
      <h2>Ready to order? Let's go!</h2>

      <form>
        <div>
          <label htmlFor="customer">First Name</label>
          <input id="customer" type="text" name="customer" required />
        </div>

        <div>
          <label htmlFor="phone">Phone number</label>
          <div>
            <input id="phone" type="tel" name="phone" required />
          </div>
        </div>

        <div>
          <label htmlFor="address">Address</label>
          <div>
            <input id="address" type="text" name="address" required />
          </div>
        </div>

        <div>
          <input
            type="checkbox"
            name="priority"
            id="priority"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <button>Order now</button>
        </div>
      </form>
    </div>
  );
}
